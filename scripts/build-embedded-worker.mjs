#!/usr/bin/env node
/**
 * Fallback deploy: embeds .output/public into a single Worker script
 * (no Workers Static Assets upload). Used when the assets upload API is
 * unavailable, e.g. behind a credential-injecting proxy.
 * Normal deploys should use `pnpm deploy` (wrangler.jsonc + static assets).
 */
import { readdir, stat, writeFile, mkdir } from 'node:fs/promises'
import { join, relative, extname } from 'node:path'

const pub = '.output/public'
const outDir = '.output/worker'
// Images (/images/*, /_ipx/*) live in R2 (scripts/upload-media-r2.mjs) and are served via the MEDIA binding.
const MEDIA_PREFIXES = ['images/', '_ipx/']

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff',
}

async function walk(dir) {
  const out = []
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name)
    if (e.isDirectory()) out.push(...await walk(p))
    else out.push(p)
  }
  return out
}

const files = (await walk(pub)).filter((f) => {
  const rel = relative(pub, f)
  if (rel === '_headers') return false
  if (MEDIA_PREFIXES.some(p => rel.startsWith(p))) return false
  return TYPES[extname(f)] || rel.endsWith('_payload.json')
})

let imports = ''
let entries = ''
files.forEach((f, i) => {
  const rel = relative(pub, f)
  imports += `import f${i} from ${JSON.stringify('../public/' + rel)}\n`
  entries += `  [${JSON.stringify('/' + rel)}, [f${i}, ${JSON.stringify(TYPES[extname(f)] || 'application/octet-stream')}]],\n`
})

const worker = `${imports}
const FILES = new Map([\n${entries}])
const SEC = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
}
function respond(path, body, type, status = 200) {
  const h = new Headers({ ...SEC, 'Content-Type': type })
  if (path.startsWith('/_nuxt/') || path.startsWith('/_ipx/')) h.set('Cache-Control', 'public, max-age=31536000, immutable')
  else if (type.startsWith('text/html') || path === '/sw.js') h.set('Cache-Control', 'public, max-age=0, must-revalidate')
  return new Response(body, { status, headers: h })
}
const MEDIA = ${JSON.stringify(MEDIA_PREFIXES.map(p => '/' + p))}
/** Images from R2, fronted by the edge cache so repeat hits don't cost R2 reads. */
// Edge cache is per Cloudflare location: the first visitor in a city pays one R2 read (bucket is in ENAM), then HIT.
async function media(req, env, ctx, path) {
  const cache = caches.default
  const hit = await cache.match(req)
  if (hit) {
    const r = new Response(hit.body, hit)
    r.headers.set('X-Media-Cache', 'HIT')
    return r
  }
  let obj = await env.MEDIA.get(path.slice(1))
  // A size that wasn't prerendered (e.g. client-only cart thumbnails): serve the original instead of a broken image.
  if (!obj && path.startsWith('/_ipx/')) {
    const orig = path.indexOf('/images/')
    if (orig > 0) obj = await env.MEDIA.get(path.slice(orig + 1))
  }
  if (!obj) return null
  const h = new Headers(SEC)
  obj.writeHttpMetadata(h)
  h.set('ETag', obj.httpEtag)
  h.set('Cache-Control', 'public, max-age=31536000, immutable')
  h.set('X-Media-Cache', 'MISS')
  if (req.headers.get('If-None-Match') === obj.httpEtag) return new Response(null, { status: 304, headers: h })
  const res = new Response(req.method === 'HEAD' ? null : obj.body, { headers: h })
  if (req.method === 'GET') ctx.waitUntil(cache.put(req, res.clone()))
  return res
}
export default {
  async fetch(req, env, ctx) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Method not allowed', { status: 405 })
    const url = new URL(req.url)
    let path = decodeURIComponent(url.pathname)
    // Pre-launch product URLs (/products/sample-…) moved permanently to the clean slugs.
    if (path.startsWith('/products/sample-')) {
      return Response.redirect(new URL(path.replace('/products/sample-', '/products/') + url.search, url).toString(), 301)
    }
    if (MEDIA.some(p => path.startsWith(p))) {
      const res = await media(req, env, ctx, path)
      if (res) return res
    }
    for (const p of [path, path.replace(/\\/?$/, '/index.html'), path + '.html']) {
      const f = FILES.get(p)
      if (f) return respond(p, f[0], f[1])
    }
    const nf = FILES.get('/404.html')
    return respond('/404.html', nf ? nf[0] : 'Not found', 'text/html; charset=utf-8', 404)
  },
}
`
await mkdir(outDir, { recursive: true })
await writeFile(join(outDir, 'index.mjs'), worker)
const size = (await Promise.all(files.map(f => stat(f)))).reduce((s, x) => s + x.size, 0)
console.log(`Embedded ${files.length} files (${(size / 1024 / 1024).toFixed(2)} MB raw) → ${outDir}/index.mjs`)
