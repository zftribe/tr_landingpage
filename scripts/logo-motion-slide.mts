/**
 * Required CI guard for H1. 100ms into a Click play, the T's rendered box
 * must have moved at least 1 CSS pixel from rest. A transform on an SVG
 * child is already in viewBox units, so a second scale leaves it still.
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.join(import.meta.dirname, '..')
const css = readFileSync(path.join(root, 'app/tr-click.css'), 'utf8')
const legacy = readFileSync(path.join(root, 'app/legacy.css'), 'utf8')
const svg = readFileSync(path.join(root, 'brand/motion/tr/tr-click.svg'), 'utf8')

function fail(message: string): never {
  console.error(message)
  process.exit(1)
}

if (!css.includes('transform: translate(-80px, -143px)')) {
  fail('trBt must start at translate(-80px, -143px), the TR-B snippet')
}
if (css.includes('--tr-px') || css.includes('1197.43') || legacy.includes('--tr-px')) {
  fail('the Click slide must not be scaled a second time with --tr-px')
}
if (!css.includes('-webkit-tap-highlight-color: transparent')) {
  fail('the header mark needs -webkit-tap-highlight-color: transparent')
}

const html = `<!DOCTYPE html>
<meta charset="utf-8">
<style>
${css}
  body { margin: 40px; background: #0b0b0f; }
  a.nav-brand { display: flex; align-items: center; gap: 10px; color: #F9A825; text-decoration: none; }
  .nav-brand .tr-mark { height: 30px; width: 30px; flex: none; display: block; aspect-ratio: 1; }
</style>
<a class="nav-brand tr-motion" href="#home">${svg} TRADING REPUBLIC</a>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 })
await page.emulateMedia({ reducedMotion: 'no-preference' })
await page.setContent(html, { waitUntil: 'load' })

const moved = await page.evaluate(async () => {
  const host = document.querySelector<HTMLElement>('a.nav-brand')
  const pt = host?.querySelector<SVGGraphicsElement>('g[fill="#FFB400"] path.pt')
  const mark = host?.querySelector('svg')
  if (!host || !pt || !mark) return { error: 'mark missing' }
  const rest = pt.getBoundingClientRect()
  const box = mark.getBoundingClientRect()
  host.classList.add('tr-go')
  const anims = pt.getAnimations().map((item) => item.animationName)
  const anim = pt.getAnimations().find((item) => item.animationName === 'trBt')
  if (!anim) {
    return { error: `trBt did not start (${anims.join(',') || 'none'}; ${getComputedStyle(pt).animationName})` }
  }
  anim.pause()
  anim.currentTime = 100
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  const now = pt.getBoundingClientRect()
  const boxNow = mark.getBoundingClientRect()
  return {
    dx: now.x - rest.x,
    dy: now.y - rest.y,
    rest: { x: rest.x, y: rest.y, w: rest.width, h: rest.height },
    now: { x: now.x, y: now.y, w: now.width, h: now.height },
    mark: { w: box.width, h: box.height, w2: boxNow.width, h2: boxNow.height },
  }
})

await browser.close()

if ('error' in moved && moved.error) fail(String(moved.error))
const dx = moved.dx
const dy = moved.dy
const distance = Math.hypot(dx, dy)
console.log(`T at 100ms: dx ${dx.toFixed(2)} px, dy ${dy.toFixed(2)} px, distance ${distance.toFixed(2)} px`)
console.log(`mark box ${moved.mark.w.toFixed(1)}x${moved.mark.h.toFixed(1)} stayed ${moved.mark.w2.toFixed(1)}x${moved.mark.h2.toFixed(1)}`)
if (distance < 1) fail(`T moved ${distance.toFixed(3)} px at 100ms, need at least 1`)
if (Math.abs(moved.mark.w - moved.mark.w2) > 0.5 || Math.abs(moved.mark.h - moved.mark.h2) > 0.5) {
  fail('the mark box changed size during the slide')
}
console.log('slide guard passed')
