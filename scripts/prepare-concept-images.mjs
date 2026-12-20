/**
 * Prepare AI concept images (ChatGPT / Nano Banana) for the site.
 * Usage: node scripts/prepare-concept-images.mjs <input-dir> [--tag]
 *
 * - cutout: product shot. Trimmed, padded and saved with a transparent background.
 *   White-background JPGs are "knocked out": near-white pixels connected to the image edge
 *   become transparent, with a soft edge.
 * - photo: lifestyle shot, kept as-is (resized only).
 * Output: public/images/concept/<slug>.webp
 * --tag adds a small "AI CONCEPT" pill so nobody mistakes it for real photography.
 * TODO(client): replace with real product photography before launch.
 */
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const args = process.argv.slice(2)
const inDir = args.find(a => !a.startsWith('--'))
const TAG = args.includes('--tag')
if (!inDir) throw new Error('Usage: node scripts/prepare-concept-images.mjs <input-dir> [--tag]')

const ITEMS = [
  { file: '3.webp', slug: 'classic', kind: 'cutout' },
  { file: '4.webp', slug: 'ginger', kind: 'cutout' },
  { file: '6.webp', slug: 'pineapple', kind: 'cutout' },
  { file: '5.webp', slug: 'bundle6', kind: 'cutout' },
  { file: '7.jpg', slug: 'party24', kind: 'cutout' },
  { file: '8.jpg', slug: 'bundle12', kind: 'cutout' },
  { file: '9.jpg', slug: 'mint', kind: 'cutout' },
  { file: '12.jpg', slug: 'sampler', kind: 'cutout' },
  { file: '13.jpg', slug: 'dispenser', kind: 'cutout' },
  { file: '10.jpg', slug: 'flatlay', kind: 'photo' },
  { file: '11.jpg', slug: 'lifestyle', kind: 'photo' },
]
const OUT = 'public/images/concept'
mkdirSync(OUT, { recursive: true })

/** Flood-fill near-white from the borders → transparent; feather the boundary. */
async function knockout(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h } = info
  const HARD = 238, SOFT = 222 // brightness of the background vs the soft edge band
  const lum = i => Math.min(data[i], data[i + 1], data[i + 2])
  const chroma = i => Math.max(data[i], data[i + 1], data[i + 2]) - lum(i)
  const isBg = p => { const i = p * 4; return lum(i) >= SOFT && chroma(i) < 18 }
  const seen = new Uint8Array(w * h)
  const stack = []
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x)
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1)
  while (stack.length) {
    const p = stack.pop()
    if (seen[p] || !isBg(p)) continue
    seen[p] = 1
    const i = p * 4, l = lum(i)
    data[i + 3] = l >= HARD ? 0 : Math.round(255 * (HARD - l) / (HARD - SOFT))
    const x = p % w
    if (x > 0) stack.push(p - 1)
    if (x < w - 1) stack.push(p + 1)
    if (p >= w) stack.push(p - w)
    if (p < w * (h - 1)) stack.push(p + w)
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer()
}

const tag = (w) => {
  const fs = Math.round(w * 0.026), h = Math.round(fs * 2.1), tw = Math.round(fs * 8.4)
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="${h}">
    <rect width="${tw}" height="${h}" rx="${h / 2}" fill="#1d1d1f" fill-opacity="0.72"/>
    <text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="${fs}" letter-spacing="1" fill="#fff">AI CONCEPT</text>
  </svg>`)
}

for (const { file, slug, kind } of ITEMS) {
  const src = join(inDir, file)
  let img
  if (kind === 'photo') {
    img = await sharp(src).resize({ width: 1400, withoutEnlargement: true }).toBuffer({ resolveWithObject: true })
  } else {
    const meta = await sharp(src).metadata()
    const base = meta.hasAlpha ? await sharp(src).png().toBuffer() : await knockout(src)
    const trimmed = await sharp(base).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true })
    const pad = Math.round(Math.max(trimmed.info.width, trimmed.info.height) * 0.06)
    img = await sharp(trimmed.data)
      .extend({ top: pad * 2, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png().toBuffer({ resolveWithObject: true })
  }
  const layers = []
  if (TAG) {
    const t = tag(img.info.width), tm = await sharp(t).metadata()
    layers.push({ input: t, top: Math.round(tm.height * 0.4), left: img.info.width - tm.width - Math.round(tm.height * 0.4) })
  }
  await sharp(img.data).composite(layers).webp({ quality: kind === 'photo' ? 80 : 88, alphaQuality: 90 }).toFile(join(OUT, `${slug}.webp`))
  console.log(`${slug}.webp ${img.info.width}x${img.info.height}`)
}
