/**
 * CI guard for the Welcome header mark.
 * One animation, gzipped, must stay at or under 30 KB. The SVG is inlined
 * from the repo and has to be decorative, logo-gold, and free of active content.
 */
import { gzipSync } from 'node:zlib'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { logoMotionEnabled } from '../lib/logo-motion.ts'
import { applyHeaderMark, readHeaderMark, sanitizeSvg } from '../lib/tr-mark.ts'

const root = path.join(import.meta.dirname, '..')
const LIMIT = 30 * 1024

const files = [
  'brand/motion/tr/tr-click.svg',
  'app/tr-click.css',
  'components/HeaderLogoMotion.tsx',
]

function fail(message: string): never {
  console.error(message)
  process.exit(1)
}

function gzipped(buf: Buffer | string): number {
  return gzipSync(typeof buf === 'string' ? Buffer.from(buf) : buf).length
}

const parts = files.map((file) => {
  const text = readFileSync(path.join(root, file), 'utf8')
  const size = gzipped(text)
  console.log(`${file}: ${size} bytes gzipped`)
  return text
})

const total = gzipped(parts.join('\n'))
console.log(`TR-B Click total: ${total} bytes gzipped (limit ${LIMIT})`)
if (total > LIMIT) fail(`TR-B Click is ${total} bytes gzipped, over ${LIMIT}`)

const svg = readHeaderMark()
const master = readFileSync(path.join(root, 'brand/motion/tr/tr.svg'), 'utf8')
sanitizeSvg(master)

const paths = [...svg.matchAll(/<path class="(?:pb|pu|pt)" d="([^"]+)"/g)].map((match) => match[1])
const unique = [...new Set(paths)]
if (unique.length !== 3) fail(`expected 3 traced paths, found ${unique.length}`)
for (const d of unique) {
  if (!master.includes(d)) fail('a Click path is not in the traced tr.svg master')
}

const css = parts[1]
if (/animation-iteration-count:\s*infinite|infinite/.test(css)) {
  fail('TR mark animation must play once')
}
if (!css.includes('animation-fill-mode') && !css.includes('backwards')) {
  fail('Click must use animation-fill-mode backwards')
}
if (!css.includes('prefers-reduced-motion')) fail('missing reduced-motion still')

const motionSource = parts[2]
if (!motionSource.includes(':focus-visible')) fail('keyboard trigger must be focus-visible')
if (motionSource.includes('autoplay')) fail('motion source must not autoplay')

if (/<video\b/i.test(parts.join('\n'))) {
  fail('this header ships no video; a video fallback would need muted, playsinline, preload=none and a poster')
}

const sample = '<a href="#home" class="nav-brand"><img src="TR%20logo.png" alt=""> TRADING REPUBLIC</a>'
const swapped = applyHeaderMark(sample, svg)
if (!swapped.includes('aria-hidden="true"')) fail('mark must be aria-hidden')
if (!swapped.includes('TRADING REPUBLIC')) fail('link must keep its accessible name')
if (!swapped.includes('width="30"') || !swapped.includes('height="30"')) fail('mark needs a fixed box')
if (swapped.includes(sample.slice(sample.indexOf('<img')))) fail('header PNG should be replaced when motion is on')

const cases: [Record<string, string | undefined>, boolean, string][] = [
  [{ VERCEL_ENV: 'production' }, false, 'production default stays off'],
  [{ VERCEL_ENV: 'production', NEXT_PUBLIC_LOGO_MOTION: '0' }, false, 'production explicit 0 stays off'],
  [{ VERCEL_ENV: 'production', NEXT_PUBLIC_LOGO_MOTION: '' }, false, 'production empty flag stays off'],
  [{ VERCEL_ENV: 'production', NEXT_PUBLIC_LOGO_MOTION: '1' }, true, 'production on only when the flag is 1'],
  [{ VERCEL_ENV: 'preview' }, true, 'preview turns the flag on'],
  [{ VERCEL_ENV: 'preview', NEXT_PUBLIC_LOGO_MOTION: '0' }, false, 'explicit 0 wins on preview'],
  [{ NEXT_PUBLIC_LOGO_MOTION: '1' }, true, 'local preview flag'],
  [{}, false, 'local default stays off'],
]
for (const [env, expected, label] of cases) {
  if (logoMotionEnabled(env) !== expected) fail(`flag check failed: ${label}`)
}

// Reduced motion: the Click mark must stay still (CSS rule + JS guard).
const clickCss = readFileSync(path.join(root, 'app/tr-click.css'), 'utf8')
if (!/@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.tr-click[\s\S]*?animation:\s*none/.test(clickCss)) {
  fail('tr-click.css needs a prefers-reduced-motion rule that stops the Click mark')
}
const headerJs = readFileSync(path.join(root, 'components/HeaderLogoMotion.tsx'), 'utf8')
if (!/prefers-reduced-motion/.test(headerJs) || !/reduced\.matches/.test(headerJs)) {
  fail('HeaderLogoMotion must not play when prefers-reduced-motion is set')
}

// #programs rail: the locked LP / Wealth Builder / Web3 marks, each at or under 30 KB gzipped.
const railShapes = readFileSync(path.join(root, 'components/logo-motion/product-shapes.tsx'), 'utf8')
const railCss = gzipSync(readFileSync(path.join(root, 'components/logo-motion/motion.css'))).length
const railPlay = gzipSync(readFileSync(path.join(root, 'components/logo-motion/play.tsx'))).length
for (const name of ['LP_SVG', 'WB_SVG', 'W3_SVG']) {
  const m = railShapes.match(new RegExp(`const ${name} = '([^']+)'`))
  if (!m) { fail(`rail mark ${name} missing`); continue }
  if (/<script|foreignObject|href=/i.test(m[1])) fail(`rail mark ${name} has active content`)
  const kb = gzipSync(Buffer.from(m[1])).length + railCss + railPlay
  console.log(`rail ${name}: ${kb} bytes gzipped with motion.css + play.tsx (limit 30720)`)
  if (kb > 30720) fail(`rail mark ${name} is over 30 KB gzipped`)
}
for (const file of ['components/logo-motion/motion.css', 'components/logo-motion/play.tsx', 'components/logo-motion/raster-mark.tsx']) {
  if (readFileSync(path.join(root, file), 'utf8').includes('prefers-reduced-motion')) {
    fail(`${file}: course marks must play identically for every motion preference`)
  }
}

// Blueprint / TI / Pathfinders: locked video + end-frame poster, each logo at or under 30 KB.
for (const id of ['blueprint', 'ti', 'pathfinders']) {
  const dir = path.join(root, 'public/logos/motion')
  const poster = readFileSync(path.join(dir, `${id}-end.webp`)).length
  for (const ext of ['webm', 'mp4']) {
    const kb = readFileSync(path.join(dir, `${id}.${ext}`)).length + poster
    console.log(`raster ${id}.${ext} + poster: ${kb} bytes (limit 30720)`)
    if (kb > 30720) fail(`raster ${id}.${ext} + poster is over 30 KB`)
  }
}
const rasterTsx = readFileSync(path.join(root, 'components/logo-motion/raster-mark.tsx'), 'utf8')
for (const token of ['muted', 'playsInline', 'preload="none"', 'poster=']) {
  if (!rasterTsx.includes(token)) fail(`raster mark is missing ${token}`)
}
if (/\bautoPlay\b|\bloop\b/.test(rasterTsx.replace(/\/\*[\s\S]*?\*\//g, ''))) fail('raster mark must not autoplay or loop')

console.log('logo motion checks passed')
