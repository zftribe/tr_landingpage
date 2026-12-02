"use client"

// Locked LP (C, teal), Wealth Builder (A3, green) and Web3 (I, violet) marks.
// Ported verbatim from zftribe/LMS lib/logo-motion/product-shapes.tsx (PR #486).

import { useId } from "react"
import { PlaySlot, type PlayMode } from "./play"
import "./motion.css"

const LP_SVG = '<defs ><linearGradient id="glpc" x1="0" y1="0" x2="256" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2BD9C9"/><stop offset="1" stop-color="#0B7FA3"/></linearGradient><linearGradient id="blpc" x1="0" y1="0" x2="256" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1E8FD0"/><stop offset="1" stop-color="#2B5FB8"/></linearGradient></defs><path fill="url(#glpc)" fill-rule="evenodd" d="M84 100.21 L72.57 120 L72.57 120 L71.56 121.83 L70.6 123.69 L69.7 125.59 L68.87 127.51 L68.1 129.46 L67.4 131.43 L66.76 133.42 L66.18 135.44 L65.67 137.47 L65.23 139.51 L64.85 141.57 L64.55 143.65 L64.31 145.73 L64.14 147.81 L64.03 149.91 L64 152 L64.03 154.09 L64.14 156.19 L64.31 158.27 L64.55 160.35 L64.85 162.43 L65.23 164.49 L65.67 166.53 L66.18 168.56 L66.76 170.58 L67.4 172.57 L68.1 174.54 L68.87 176.49 L69.7 178.41 L70.6 180.31 L71.56 182.17 L72.57 184 L73.65 185.8 L74.79 187.56 L75.98 189.28 L77.23 190.96 L78.53 192.6 L79.88 194.2 L81.29 195.75 L82.75 197.25 L84 198.47Z" class="lm-bin-l"/><path fill="#9BF5EA" fill-rule="evenodd" d="M111 53.44 L91 88.09 L91 204.21 L92.44 205.21 L94.2 206.35 L96 207.43 L97.83 208.44 L99.69 209.4 L101.59 210.3 L103.51 211.13 L105.46 211.9 L107.43 212.6 L109.42 213.24 L111 213.69Z" class="lm-bar-l"/><path fill="#9BF5EA" fill-rule="evenodd" d="M138 41.32 L128 24 L118 41.32 L118 215.21 L119.65 215.45 L121.73 215.69 L123.81 215.86 L125.91 215.97 L128 216 L130.09 215.97 L132.19 215.86 L134.27 215.69 L136.35 215.45 L138 215.21Z" class="lm-drop"/><path fill="#9BF5EA" fill-rule="evenodd" d="M165 88.09 L145 53.44 L145 213.69 L146.58 213.24 L148.57 212.6 L150.54 211.9 L152.49 211.13 L154.41 210.3 L156.31 209.4 L158.17 208.44 L160 207.43 L161.8 206.35 L163.56 205.21 L165 204.21Z" class="lm-bar-r"/><path fill="url(#glpc)" fill-rule="evenodd" d="M172 198.47 L173.25 197.25 L174.71 195.75 L176.12 194.2 L177.47 192.6 L178.77 190.96 L180.02 189.28 L181.21 187.56 L182.35 185.8 L183.43 184 L184.44 182.17 L185.4 180.31 L186.3 178.41 L187.13 176.49 L187.9 174.54 L188.6 172.57 L189.24 170.58 L189.82 168.56 L190.33 166.53 L190.77 164.49 L191.15 162.43 L191.45 160.35 L191.69 158.27 L191.86 156.19 L191.97 154.09 L192 152 L191.97 149.91 L191.86 147.81 L191.69 145.73 L191.45 143.65 L191.15 141.57 L190.77 139.51 L190.33 137.47 L189.82 135.44 L189.24 133.42 L188.6 131.43 L187.9 129.46 L187.13 127.51 L186.3 125.59 L185.4 123.69 L184.44 121.83 L183.43 120 L183.43 120 L172 100.21Z" class="lm-bin-r"/><path fill="#9BF5EA" fill-rule="evenodd" d="M95 226 L89 226 L89 246 L95 246 L95 240 L161 240 L161 246 L167 246 L167 226 L161 226 L161 232 L95 232Z" class="lm-bracket lm-end"/><line x1="14" y1="236" x2="83" y2="236" stroke="#F4F2EB" stroke-width="4" stroke-dasharray="12 8" stroke-linecap="butt" class="lm-guide"/><line x1="173" y1="236" x2="242" y2="236" stroke="#F4F2EB" stroke-width="4" stroke-dasharray="12 8" stroke-linecap="butt" class="lm-guide"/>'

const WB_SVG = '<defs ><linearGradient id="gwba3" x1="0" y1="0" x2="256" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#43DE8C"/><stop offset="1" stop-color="#0E7A57"/></linearGradient><linearGradient id="bwba3" x1="0" y1="0" x2="256" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7EEBB0"/><stop offset="1" stop-color="#1F9E6C"/></linearGradient></defs><path fill="url(#gwba3)" fill-rule="evenodd" d="M148.93 196 L196.6 196 L238.45 68 L198.47 68 L170.49 153.6 L128.6 68 L127.4 68 L85.43 153.77 L57.12 68 L17.1 68 L59.35 196 L107.07 196 L128 153.23Z" class="lm-w"/><path fill="#B8F7CF" fill-rule="evenodd" d="M250.87 30 L210.9 30 L199.78 64 L239.76 64Z" class="lm-cap lm-end"/><path fill="url(#gwba3)" fill-rule="evenodd" d="M88 210 L88 228 L30 228 L30 210Z" class="lm-base-1"/><path fill="url(#gwba3)" fill-rule="evenodd" d="M157 210 L157 228 L99 228 L99 210Z" class="lm-base-2"/><path fill="url(#gwba3)" fill-rule="evenodd" d="M226 210 L226 228 L168 228 L168 210Z" class="lm-base-3"/><line x1="10" y1="66" x2="246" y2="66" stroke="#F4F2EB" stroke-width="4" stroke-dasharray="12 8" stroke-linecap="butt" class="lm-line"/>'

const W3_SVG = '<defs ><linearGradient id="gw3i" x1="0" y1="0" x2="256" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#B79BFF"/><stop offset="1" stop-color="#6B3FE0"/></linearGradient><linearGradient id="bw3i" x1="0" y1="0" x2="256" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9C7BFF"/><stop offset="1" stop-color="#4F2BB8"/></linearGradient></defs><path fill="#E4DAFF" fill-rule="evenodd" d="M149.39 26 L76.06 68.34 L149.39 110.67 L222.72 68.34Z" class="lm-gem lm-end"/><path fill="url(#gw3i)" fill-rule="evenodd" d="M73 125.01 L73 136.29 L146.33 178.63 L146.33 167.34ZM73 176.38 L73 187.66 L146.33 230 L146.33 218.71ZM146.33 127.26 L146.33 115.97 L73 73.63 L73 84.92Z" class="lm-left"/><path fill="url(#bw3i)" fill-rule="evenodd" d="M152.45 178.63 L225.78 136.29 L225.78 125.01 L152.45 167.34ZM152.45 230 L225.78 187.66 L225.78 176.38 L152.45 218.71ZM225.78 73.63 L152.45 115.97 L152.45 127.26 L225.78 84.92Z" class="lm-right"/><path fill="url(#gw3i)" fill-rule="evenodd" d="M76.06 119.71 L149.39 162.05 L222.72 119.71 L200.23 106.73 L149.39 136.08 L98.54 106.73Z" class="lm-face"/><path fill="url(#gw3i)" fill-rule="evenodd" d="M76.06 171.08 L149.39 213.42 L222.72 171.08 L200.23 158.1 L149.39 187.46 L98.54 158.1Z" class="lm-face"/><line x1="7.94" y1="154.57" x2="61.94" y2="154.57" stroke="#F4F2EB" stroke-width="4" stroke-dasharray="12 8" stroke-linecap="butt" class="lm-guide"/><line x1="7.94" y1="103.2" x2="61.94" y2="103.2" stroke="#F4F2EB" stroke-width="4" stroke-dasharray="12 8" stroke-linecap="butt" class="lm-guide"/>'


function scoped(markup: string, uid: string) {
  return markup.replace(/id="([^"]+)"/g, (_, id) => `id="${uid}-${id}"`).replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${uid}-${id})`)
}

function Scaled({ markup, size }: { markup: string; size: number }) {
  const uid = useId().replace(/:/g, "")
  return (
    <svg
      viewBox="0 0 256 256"
      width={size}
      height={size}
      overflow="visible"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: scoped(markup, uid) }}
    />
  )
}

function Mark({ markup, size, mode, label, className }: {
  markup: string
  size: number
  mode: PlayMode
  label?: string
  className?: string
}) {
  return (
    <PlaySlot mode={mode} width={size} height={size} label={label} className={className}>
      <Scaled markup={markup} size={size} />
    </PlaySlot>
  )
}

export function LpMark(props: { size: number; mode: PlayMode; label?: string; className?: string }) {
  return <Mark markup={LP_SVG} {...props} />
}
export function WbMark(props: { size: number; mode: PlayMode; label?: string; className?: string }) {
  return <Mark markup={WB_SVG} {...props} />
}
export function W3Mark(props: { size: number; mode: PlayMode; label?: string; className?: string }) {
  return <Mark markup={W3_SVG} {...props} />
}
