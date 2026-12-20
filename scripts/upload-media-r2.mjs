#!/usr/bin/env node
/**
 * Upload built images (.output/public/images + prerendered /_ipx variants) to R2.
 * The Worker serves /images/* and /_ipx/* from the MEDIA binding, so they no longer
 * bloat the Worker bundle (see scripts/build-embedded-worker.mjs).
 *
 * Env: CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN (R2 edit), R2_BUCKET (default zobotribe-media)
 * Usage: node scripts/upload-media-r2.mjs   (run after `npm run generate`)
 */
import { readdir } from 'node:fs/promises'
import { join, relative, extname } from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const run = promisify(execFile)
const { CLOUDFLARE_ACCOUNT_ID: ACC, CLOUDFLARE_API_TOKEN: TOKEN, R2_BUCKET = 'zobotribe-media' } = process.env
if (!ACC || !TOKEN) throw new Error('Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN')

const pub = '.output/public'
const TYPES = { '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.avif': 'image/avif' }
const CONCURRENCY = 8

async function walk(dir) {
  const out = []
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name)
    out.push(...(e.isDirectory() ? await walk(p) : [p]))
  }
  return out
}

const files = (await Promise.all(['images', '_ipx'].map(d => walk(join(pub, d)).catch(() => [])))).flat()
  .filter(f => TYPES[extname(f)])

let done = 0
async function upload(f) {
  const key = relative(pub, f)
  const url = `https://api.cloudflare.com/client/v4/accounts/${ACC}/r2/buckets/${R2_BUCKET}/objects/${encodeURIComponent(key)}`
  const { stdout } = await run('curl', ['-sS', '--retry', '3', '-X', 'PUT', url,
    '-H', `Authorization: Bearer ${TOKEN}`, '-H', `Content-Type: ${TYPES[extname(f)]}`, '--data-binary', `@${f}`])
  if (!JSON.parse(stdout).success) throw new Error(`${key}: ${stdout.slice(0, 200)}`)
  done++
}

const queue = [...files]
await Promise.all(Array.from({ length: CONCURRENCY }, async () => { while (queue.length) await upload(queue.shift()) }))
console.log(`Uploaded ${done}/${files.length} files to r2://${R2_BUCKET}`)
