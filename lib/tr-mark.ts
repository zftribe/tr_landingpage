import { readFileSync } from 'node:fs'
import path from 'node:path'

const CLICK_PATH = path.join(process.cwd(), 'brand/motion/tr/tr-click.svg')

const HEADER_LINK = '<a href="#home" class="nav-brand">'
const HEADER_IMG = '<img src="TR%20logo.png" alt="">'

/** Reject anything a build-time inline SVG is not allowed to carry. */
export function sanitizeSvg(svg: string): string {
  const banned = [
    /<\s*script\b/i,
    /<\s*foreignObject\b/i,
    /<\s*iframe\b/i,
    /<\s*embed\b/i,
    /<\s*object\b/i,
    /javascript\s*:/i,
    /\son[a-z]+\s*=/i,
    /\b(?:xlink:)?href\s*=\s*["']?\s*(?:https?:|\/\/|javascript:)/i,
  ]
  for (const pattern of banned) {
    if (pattern.test(svg)) {
      throw new Error(`TR mark SVG failed sanitizing (${pattern})`)
    }
  }
  if (!svg.includes('fill="#FFB400"')) {
    throw new Error('TR mark must use logo gold #FFB400')
  }
  if (/#FFB001/i.test(svg)) {
    throw new Error('TR mark still uses legacy header gold #FFB001')
  }
  return svg.trim()
}

/** Still mark, inlined from the repo. No runtime fetch. */
export function readHeaderMark(): string {
  const svg = sanitizeSvg(readFileSync(CLICK_PATH, 'utf8'))
  if (!svg.includes('aria-hidden="true"')) {
    throw new Error('TR mark SVG must be aria-hidden; the brand link keeps the name')
  }
  return svg
}

/**
 * Swap only the Welcome header image. The footer logo uses a different alt
 * and stays the PNG. The link text stays, so the accessible name is unchanged.
 */
export function applyHeaderMark(html: string, svg: string): string {
  const marks = html.split(HEADER_IMG).length - 1
  if (marks !== 1 || !html.includes(HEADER_LINK)) {
    throw new Error(`Welcome header mark placeholder missing (found ${marks})`)
  }
  return html
    .replace(HEADER_LINK, '<a href="#home" class="nav-brand tr-motion">')
    .replace(HEADER_IMG, svg)
}
