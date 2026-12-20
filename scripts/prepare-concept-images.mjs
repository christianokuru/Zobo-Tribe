/**
 * Prepare AI concept product shots (transparent PNG/WebP from ChatGPT) for the site.
 * Usage: node scripts/prepare-concept-images.mjs <input-dir> [--tag]
 * Input files are mapped by name below. Output: public/images/concept/<slug>.webp
 * --tag adds a small "AI CONCEPT" pill so nobody mistakes it for real photography.
 * TODO(client): replace with real product photography before launch.
 */
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const args = process.argv.slice(2)
const inDir = args.find(a => !a.startsWith('--'))
const TAG = args.includes('--tag')
if (!inDir) throw new Error('Usage: node scripts/prepare-concept-images.mjs <input-dir>')

const MAP = { 2: 'party24', 3: 'classic', 4: 'ginger', 5: 'bundle6', 6: 'pineapple' }
const OUT = 'public/images/concept'
const MAX = 1200
mkdirSync(OUT, { recursive: true })

const tag = (w) => {
  const fs = Math.round(w * 0.026), h = Math.round(fs * 2.1), tw = Math.round(fs * 8.4)
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="${h}">
    <rect width="${tw}" height="${h}" rx="${h / 2}" fill="#1d1d1f" fill-opacity="0.72"/>
    <text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="${fs}" letter-spacing="1" fill="#fff">AI CONCEPT</text>
  </svg>`)
}

for (const [n, slug] of Object.entries(MAP)) {
  const trimmed = await sharp(join(inDir, `${n}.webp`)).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true })
  const { width, height } = trimmed.info
  const pad = Math.round(Math.max(width, height) * 0.06)
  const framed = await sharp(trimmed.data)
    .extend({ top: pad * 2, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .resize({ width: MAX, height: MAX, fit: 'inside' })
    .toBuffer({ resolveWithObject: true })
  const t = tag(framed.info.width)
  const tm = await sharp(t).metadata()
  await sharp(framed.data)
    .composite(TAG ? [{ input: t, top: Math.round(tm.height * 0.4), left: framed.info.width - tm.width - Math.round(tm.height * 0.4) }] : [])
    .webp({ quality: 88, alphaQuality: 90 })
    .toFile(join(OUT, `${slug}.webp`))
  console.log(`${slug}.webp ${framed.info.width}x${framed.info.height}`)
}
