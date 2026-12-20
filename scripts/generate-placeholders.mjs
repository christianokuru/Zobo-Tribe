#!/usr/bin/env node
/**
 * Generates on-brand PLACEHOLDER imagery for the mockup (bottles, bundles,
 * hero, gallery, OG image, PWA icons). Every raster carries a small
 * "placeholder" watermark.
 *
 * TODO(client): replace everything in /public/images with real photography.
 *
 * Usage: pnpm images
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')

const C = {
  cream: '#fdfaf5',
  cream2: '#f2e5cd',
  hib: '#8b1c3e',
  hibDark: '#3f0819',
  gold: '#d4941a',
  goldLight: '#eec756',
}

const SERIF = "Bitstream Charter, DejaVu Serif, serif"
const SANS = "Inter, DejaVu Sans, sans-serif"

/* ───────── primitives ───────── */

function flower(cx, cy, r, fill, rot = 0, opacity = 1) {
  const petals = Array.from({ length: 5 }, (_, i) => {
    const a = rot + i * 72
    return `<ellipse cx="${cx}" cy="${cy - r * 0.55}" rx="${r * 0.42}" ry="${r * 0.6}" fill="${fill}" transform="rotate(${a} ${cx} ${cy})"/>`
  }).join('')
  return `<g opacity="${opacity}">${petals}<circle cx="${cx}" cy="${cy}" r="${r * 0.18}" fill="${C.goldLight}"/></g>`
}

/** A glass bottle, origin = bottom centre. h = total height. */
function bottle(x, y, h, liquid, label, name, uid) {
  const w = h * 0.36
  const neckW = w * 0.38
  const bodyTop = y - h * 0.68
  const shoulder = y - h * 0.78
  const neckTop = y - h * 0.92
  const capTop = y - h
  const l = x - w / 2
  const r = x + w / 2
  const body = `M${l} ${y - 14} Q${l} ${y} ${l + 14} ${y} L${r - 14} ${y} Q${r} ${y} ${r} ${y - 14} L${r} ${bodyTop}
    C${r} ${shoulder} ${x + neckW / 2} ${shoulder} ${x + neckW / 2} ${neckTop} L${x - neckW / 2} ${neckTop}
    C${x - neckW / 2} ${shoulder} ${l} ${shoulder} ${l} ${bodyTop} Z`
  const fs = Math.max(10, h * 0.045)
  return `
  <defs>
    <linearGradient id="liq${uid}" x1="0" x2="1">
      <stop offset="0" stop-color="${liquid}" stop-opacity="0.95"/>
      <stop offset="0.45" stop-color="${liquid}" stop-opacity="0.78"/>
      <stop offset="1" stop-color="${C.hibDark}" stop-opacity="0.95"/>
    </linearGradient>
    <clipPath id="clip${uid}"><path d="${body}"/></clipPath>
  </defs>
  <ellipse cx="${x}" cy="${y + 6}" rx="${w * 0.62}" ry="${h * 0.025}" fill="${C.hibDark}" opacity="0.18"/>
  <path d="${body}" fill="url(#liq${uid})"/>
  <g clip-path="url(#clip${uid})">
    <rect x="${l}" y="${neckTop}" width="${w}" height="${h * 0.1}" fill="#fff" opacity="0.18"/>
    <rect x="${l + w * 0.12}" y="${neckTop}" width="${w * 0.08}" height="${h}" fill="#fff" opacity="0.28"/>
  </g>
  <rect x="${x - neckW / 2 - 3}" y="${capTop}" width="${neckW + 6}" height="${h * 0.085}" rx="4" fill="${C.gold}"/>
  <rect x="${x - neckW / 2 - 3}" y="${capTop + h * 0.06}" width="${neckW + 6}" height="${h * 0.012}" fill="${C.hibDark}" opacity="0.25"/>
  <rect x="${l}" y="${y - h * 0.5}" width="${w}" height="${h * 0.3}" fill="${C.cream}"/>
  <rect x="${l}" y="${y - h * 0.5}" width="${w}" height="${h * 0.02}" fill="${label}"/>
  <rect x="${l}" y="${y - h * 0.22}" width="${w}" height="${h * 0.02}" fill="${label}"/>
  ${flower(x, y - h * 0.425, h * 0.04, label, 10)}
  <text x="${x}" y="${y - h * 0.335}" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="${fs * 1.15}" fill="${C.hib}">ZoboTribe</text>
  <text x="${x}" y="${y - h * 0.28}" text-anchor="middle" font-family="${SANS}" font-weight="600" font-size="${fs * 0.62}" letter-spacing="${fs * 0.08}" fill="${label}">${name.toUpperCase().replace(/&/g, "&amp;")}</text>`
}

function frame(w, h, inner, { bg = C.cream, blob = C.cream2, watermark = true, transparent = false } = {}) {
  const wm = watermark
    ? `<rect x="${w / 2 - 170}" y="${h - 58}" width="340" height="34" rx="17" fill="${C.hibDark}" opacity="0.72"/>
       <text x="${w / 2}" y="${h - 35}" text-anchor="middle" font-family="${SANS}" font-size="15" font-weight="600" letter-spacing="2" fill="#fff">PLACEHOLDER · REAL PHOTO TBC</text>`
    : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  ${transparent ? '' : `<rect width="${w}" height="${h}" fill="${bg}"/>
  <circle cx="${w * 0.5}" cy="${h * 0.47}" r="${Math.min(w, h) * 0.38}" fill="${blob}"/>`}
  ${inner}
  ${wm}
</svg>`
}

const decoFlowers = (w, h, color) =>
  flower(w * 0.15, h * 0.18, w * 0.07, color, 12, 0.85) +
  flower(w * 0.86, h * 0.26, w * 0.05, color, 40, 0.7) +
  flower(w * 0.82, h * 0.8, w * 0.06, color, 70, 0.6)

/* ───────── compositions ───────── */

const flavours = {
  classic: { liquid: '#8b1c3e', label: '#8b1c3e', name: 'Classic', bg: '#f9f2e6', blob: '#f6cbd5' },
  ginger: { liquid: '#9a1d43', label: '#b77213', name: 'Ginger Kick', bg: '#fdf9ec', blob: '#f4de8f' },
  pineapple: { liquid: '#b5284f', label: '#d4941a', name: 'Pineapple', bg: '#fdf9ec', blob: '#faefc9' },
  mint: { liquid: '#a0284a', label: '#3f7a52', name: 'Mint & Lime', bg: '#f3f7f1', blob: '#d6e8d4' },
}

const W = 1200
const H = 1500
/** UI v2: product imagery as transparent cut-outs that sit on bento card colours. */
const STUDIO = true

function singleShot(f, variant) {
  const inner =
    variant === 1
      ? decoFlowers(W, H, f.blob === '#f6cbd5' ? '#e26f8b' : f.label) + bottle(W / 2, H * 0.86, H * 0.7, f.liquid, f.label, f.name, 'a')
      : variant === 2
        ? bottle(W * 0.38, H * 0.86, H * 0.66, f.liquid, f.label, f.name, 'a') +
          bottle(W * 0.64, H * 0.88, H * 0.5, f.liquid, f.label, f.name, 'b') +
          flower(W * 0.82, H * 0.2, W * 0.08, f.label, 20, 0.8)
        : `<rect x="0" y="${H * 0.78}" width="${W}" height="${H * 0.22}" fill="${C.cream2}"/>` +
          bottle(W / 2, H * 0.88, H * 0.62, f.liquid, f.label, f.name, 'a') +
          flower(W * 0.2, H * 0.84, W * 0.06, '#e26f8b', 5) +
          flower(W * 0.78, H * 0.86, W * 0.05, '#e26f8b', 50)
  return frame(W, H, inner, { bg: f.bg, blob: f.blob, transparent: STUDIO })
}

function rowOfBottles(count, cols, h, list, yStart, w = W) {
  let out = ''
  const rows = Math.ceil(count / cols)
  const gap = w / (cols + 1)
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols && r * cols + c < count; c++) {
      const f = list[(r * cols + c) % list.length]
      out += bottle(gap * (c + 1), yStart + r * (h * 0.42), h, f.liquid, f.label, f.name, `r${r}c${c}`)
    }
  }
  return out
}

const all = Object.values(flavours)

function bundleShot(count, variant, badge) {
  const cols = count <= 4 ? count : count <= 6 ? 3 : count <= 12 ? 4 : 6
  const rows = Math.ceil(count / cols)
  const h = count <= 4 ? H * 0.46 : count <= 6 ? H * 0.38 : count <= 12 ? H * 0.32 : H * 0.24
  const yStart = H * 0.88 - (rows - 1) * h * 0.42
  const tag = `<rect x="${W * 0.08}" y="${H * 0.07}" width="${W * 0.3}" height="78" rx="39" fill="${C.hib}"/>
    <text x="${W * 0.23}" y="${H * 0.07 + 50}" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="34" fill="#fff">${badge}</text>`
  const crate =
    variant === 2
      ? `<rect x="${W * 0.08}" y="${H * 0.62}" width="${W * 0.84}" height="${H * 0.3}" rx="24" fill="#c99a5b"/>
         <rect x="${W * 0.08}" y="${H * 0.7}" width="${W * 0.84}" height="10" fill="#a7783f"/>
         <text x="${W / 2}" y="${H * 0.83}" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="72" fill="${C.hibDark}" opacity="0.75">ZoboTribe</text>`
      : ''
  return frame(W, H, rowOfBottles(count, cols, h, all, yStart) + crate + tag, {
    bg: variant === 2 ? '#f9f2e6' : '#fdfaf5',
    blob: variant === 2 ? '#f6cbd5' : '#f2e5cd',
    transparent: STUDIO,
  })
}

function dispenserShot(variant) {
  const x = W / 2
  const y = H * 0.84
  const w = W * 0.46
  const h = H * 0.56
  const inner = `
    <rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="40" fill="#fff" opacity="0.55" stroke="#e8d2ac" stroke-width="6"/>
    <rect x="${x - w / 2 + 14}" y="${y - h * 0.82}" width="${w - 28}" height="${h * 0.8}" rx="30" fill="${variant === 1 ? C.hib : '#b5284f'}" opacity="0.88"/>
    <rect x="${x - w / 2 - 20}" y="${y - h - 24}" width="${w + 40}" height="40" rx="20" fill="${C.gold}"/>
    <rect x="${x - 30}" y="${y - 40}" width="60" height="70" rx="10" fill="${C.gold}"/>
    <rect x="${x - w * 0.34}" y="${y - h * 0.55}" width="${w * 0.68}" height="${h * 0.2}" rx="14" fill="${C.cream}"/>
    <text x="${x}" y="${y - h * 0.44}" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="56" fill="${C.hib}">ZoboTribe</text>
    <text x="${x}" y="${y - h * 0.39}" text-anchor="middle" font-family="${SANS}" font-weight="600" font-size="24" letter-spacing="4" fill="${C.gold}">EVENT DISPENSER</text>
    <rect x="${W * 0.12}" y="${y + 20}" width="${W * 0.76}" height="16" rx="8" fill="${C.hibDark}" opacity="0.12"/>
    ${flower(W * 0.17, H * 0.2, 70, '#e26f8b', 0)}${flower(W * 0.85, H * 0.32, 52, C.gold, 30, 0.8)}`
  return frame(W, H, inner, { bg: '#f9f2e6', blob: '#f6cbd5', transparent: STUDIO })
}

function heroShot() {
  const S = 1400
  const inner =
    flower(S * 0.14, S * 0.16, 110, '#e26f8b', 0, 0.95) +
    flower(S * 0.9, S * 0.14, 70, C.gold, 25, 0.9) +
    flower(S * 0.88, S * 0.78, 90, '#d04468', 60, 0.85) +
    flower(S * 0.1, S * 0.78, 60, C.gold, 15, 0.8) +
    bottle(S * 0.3, S * 0.9, S * 0.55, flavours.ginger.liquid, flavours.ginger.label, 'Ginger Kick', 'h1') +
    bottle(S * 0.7, S * 0.9, S * 0.55, flavours.pineapple.liquid, flavours.pineapple.label, 'Pineapple', 'h2') +
    bottle(S * 0.5, S * 0.93, S * 0.7, flavours.classic.liquid, flavours.classic.label, 'Classic', 'h3')
  return frame(S, S, inner, { bg: '#f9f2e6', blob: '#f6cbd5', transparent: STUDIO })
}

function galleryTile(i) {
  const S = 900
  const f = all[i % all.length]
  const variants = [
    () => bottle(S / 2, S * 0.86, S * 0.68, f.liquid, f.label, f.name, 'g'),
    () => rowOfBottles(3, 3, S * 0.48, all, S * 0.84, S),
    () => flower(S / 2, S * 0.46, 220, '#d04468', 10) + flower(S * 0.2, S * 0.2, 80, C.gold, 30, 0.8),
    () => `<circle cx="${S / 2}" cy="${S * 0.5}" r="230" fill="#fff" stroke="${C.cream2}" stroke-width="16"/>
           <circle cx="${S / 2}" cy="${S * 0.5}" r="170" fill="${f.liquid}" opacity="0.9"/>` +
      flower(S * 0.62, S * 0.4, 60, '#eea2b4', 20),
    () => bottle(S * 0.38, S * 0.86, S * 0.6, f.liquid, f.label, f.name, 'g1') + bottle(S * 0.64, S * 0.88, S * 0.5, all[(i + 1) % 4].liquid, all[(i + 1) % 4].label, all[(i + 1) % 4].name, 'g2'),
    () => `<rect x="${S * 0.15}" y="${S * 0.25}" width="${S * 0.7}" height="${S * 0.5}" rx="30" fill="#c99a5b"/>
           <text x="${S / 2}" y="${S * 0.54}" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="70" fill="${C.hibDark}" opacity="0.7">ZoboTribe</text>`,
  ]
  return frame(S, S, variants[i % variants.length](), { bg: f.bg, blob: f.blob })
}

function aboutShot(kind) {
  const w = 1400
  const h = 1000
  const inner =
    kind === 'story'
      ? flower(w * 0.3, h * 0.45, 170, '#d04468', 0) + flower(w * 0.62, h * 0.55, 120, '#e26f8b', 30) + flower(w * 0.8, h * 0.3, 70, C.gold, 15)
      : rowOfBottles(4, 4, h * 0.6, all, h * 0.88, w)
  return frame(w, h, inner, { bg: '#f9f2e6', blob: '#f6cbd5' })
}

function ogImage() {
  const w = 1200
  const h = 630
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <rect width="${w}" height="${h}" fill="${C.hib}"/>
  <circle cx="${w * 0.78}" cy="${h * 0.5}" r="260" fill="#9a1d43"/>
  ${flower(w * 0.92, h * 0.15, 60, C.gold, 10, 0.9)}
  ${bottle(w * 0.72, h * 0.92, h * 0.78, '#6e1833', C.gold, 'Classic', 'o1')}
  ${bottle(w * 0.86, h * 0.94, h * 0.62, '#b5284f', C.gold, 'Ginger', 'o2')}
  <text x="70" y="250" font-family="${SERIF}" font-weight="700" font-size="84" fill="#fff">ZoboTribe</text>
  <text x="72" y="320" font-family="${SANS}" font-size="34" fill="${C.goldLight}">Real zobo, made in Alberta.</text>
  <text x="72" y="380" font-family="${SANS}" font-size="22" fill="#fff" opacity="0.8">Hibiscus drinks · Edmonton area delivery · Demo store</text>
</svg>`
}

function logoMark(size, { maskable = false } = {}) {
  const pad = maskable ? size * 0.2 : 0
  const s = size - pad * 2
  const cx = size / 2
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${maskable ? 0 : size * 0.22}" fill="${C.hib}"/>
  ${flower(cx, cx, s * 0.36, '#d04468', 0)}
  <text x="${cx}" y="${cx + s * 0.13}" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="${s * 0.42}" fill="#fff">Z</text>
</svg>`
}

/* ───────── write ───────── */

async function out(path, svg, opts = {}) {
  const file = join(root, path)
  await mkdir(dirname(file), { recursive: true })
  let img = sharp(Buffer.from(svg))
  if (opts.resize) img = img.resize(opts.resize, opts.resize)
  if (path.endsWith('.png')) await img.png({ compressionLevel: 9 }).toFile(file)
  else await img.jpeg({ quality: 86, mozjpeg: true }).toFile(file)
  console.log('✓', path)
}

const jobs = [
  ['images/products/classic-1.png', singleShot(flavours.classic, 1)],
  ['images/products/classic-2.png', singleShot(flavours.classic, 2)],
  ['images/products/classic-3.png', singleShot(flavours.classic, 3)],
  ['images/products/ginger-1.png', singleShot(flavours.ginger, 1)],
  ['images/products/ginger-2.png', singleShot(flavours.ginger, 3)],
  ['images/products/pineapple-1.png', singleShot(flavours.pineapple, 1)],
  ['images/products/pineapple-2.png', singleShot(flavours.pineapple, 2)],
  ['images/products/mint-1.png', singleShot(flavours.mint, 1)],
  ['images/products/mint-2.png', singleShot(flavours.mint, 3)],
  ['images/products/bundle6-1.png', bundleShot(6, 1, '6-pack')],
  ['images/products/bundle6-2.png', bundleShot(6, 2, '6-pack')],
  ['images/products/bundle12-1.png', bundleShot(12, 1, '12-pack')],
  ['images/products/bundle12-2.png', bundleShot(12, 2, '12-pack')],
  ['images/products/sampler-1.png', bundleShot(4, 1, 'Sampler')],
  ['images/products/sampler-2.png', bundleShot(4, 2, 'Sampler')],
  ['images/products/party24-1.png', bundleShot(24, 1, '24-pack')],
  ['images/products/party24-2.png', bundleShot(24, 2, '24-pack')],
  ['images/products/dispenser-1.png', dispenserShot(1)],
  ['images/products/dispenser-2.png', dispenserShot(2)],
  ['images/site/hero.png', heroShot()],
  ['images/site/about-story.jpg', aboutShot('story')],
  ['images/site/about-range.jpg', aboutShot('range')],
  ...Array.from({ length: 6 }, (_, i) => [`images/site/gallery-${i + 1}.jpg`, galleryTile(i)]),
  ['og-image.png', ogImage()],
  ['icons/pwa-192.png', logoMark(512), { resize: 192 }],
  ['icons/pwa-512.png', logoMark(512)],
  ['icons/maskable-512.png', logoMark(512, { maskable: true })],
  ['icons/apple-touch-icon.png', logoMark(512, { maskable: true }), { resize: 180 }],
]

for (const [path, svg, opts] of jobs) await out(path, svg, opts)
await writeFile(join(root, 'favicon.svg'), logoMark(64))
console.log('✓ favicon.svg')
