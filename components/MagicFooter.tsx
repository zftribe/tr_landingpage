'use client'

import { useEffect, useRef } from 'react'

export function MagicFooter() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const pen = canvas?.getContext('2d')
    if (!canvas || !pen) return
    const ctx = pen
    // The laptop in portal.webp is drawn at 85.5% of the recovered art, with the
    // streams still reaching both edges. warp() applies the same mapping to canvas points.
    const warp = (v: number, c: number, n: number) => {
      const h = v < c ? c : n - c, t = Math.abs(v - c) / h
      return c + Math.sign(v - c) * h * (0.84 * t + 0.16 * t ** 4)
    }
    const X = (x: number) => warp(x, 912, 1922), Y = (y: number) => warp(y, 380, 818)
    let seed = 1337
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647

    const motes = Array.from({ length: 46 }, () => [rand(), rand(), rand(), rand()])
    const glints = [
      [657, 187],
      [902, 627],
      [1380, 585],
      [811, 380],
      [981, 320],
      [717, 535],
    ]
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let handle = 0,
      visible = false,
      start = 0,
      last = 0
    function flash(x: number, y: number, r: number, a: number) {
      ctx.save()
      ctx.globalAlpha = a
      ctx.translate(x, y)
      ctx.fillStyle = '#ffdf94'
      ctx.beginPath()
      for (let j = 0; j < 8; j++) {
        const l = j % 2 ? r * 0.11 : j % 4 ? r * 0.8 : r
        ctx.lineTo(Math.cos((j * Math.PI) / 4) * l, Math.sin((j * Math.PI) / 4) * l)
      }
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }
    function draw(time: number) {
      handle = requestAnimationFrame(draw)
      // ~25fps on average, enough for slow motes and glows; carrying the remainder keeps
      // a 60Hz screen at 25 rather than rounding down to every third frame (20).
      const gap = time - last
      if (gap < 40) return
      last = gap > 200 ? time : time - (gap % 40)
      const t = (time - start) * 0.001
      ctx.clearRect(0, 0, 1922, 818)
      ctx.globalCompositeOperation = 'lighter'
      const g = ctx.createRadialGradient(912, 380, 4, 912, 380, 154)
      g.addColorStop(0, '#ffefab')
      g.addColorStop(0.35, '#ffac331f')
      g.addColorStop(1, '#ff9e0000')
      ctx.globalAlpha = 0.56 + 0.35 * Math.sin(t * 2.6)
      ctx.fillStyle = g
      ctx.fillRect(754, 222, 316, 316)
      for (const [u, v, w, z] of motes) {
        const p = 1 - ((t * (0.095 + z * 0.12) + v) % 1),
          dir = u > 0.5 ? 1 : -1
        const x = 912 + dir * (420 + w * 650) * p
        const y = 379 + Math.min(1, p * 4) * (75 * Math.sin(p * 6 + w * 3) + z * 100) - p * (50 + u * 220)
        ctx.globalAlpha = Math.sin(p * Math.PI) * (0.45 + 0.5 * z)
        ctx.fillStyle = w > 0.5 ? '#fff5c1' : '#ffb435'
        ctx.beginPath()
        ctx.arc(X(x), Y(y), 0.7 + z * 2.1, 0, 2 * Math.PI)
        ctx.fill()
      }
      glints.forEach(([gx, gy], i) => {
        const x = X(gx), y = Y(gy)
        const a = Math.max(0, Math.sin(t * 1.95 + i * 8.1)) ** 14
        if (a > 0.01) flash(x, y, 4 + 9 * a, a * 0.66)
      })
    }
    function update() {
      cancelAnimationFrame(handle)
      if (visible && !reduced.matches && !document.hidden) {
        start = performance.now()
        handle = requestAnimationFrame(draw)
      } else ctx.clearRect(0, 0, 1922, 818)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        update()
      },
      { rootMargin: '200px 0px' },
    )
    observer.observe(canvas)
    reduced.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(handle)
      reduced.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  // Footer-only build on top of the live site (George, 20 Dec). Decorative: it sits under the
  // existing footer and changes none of its links. The still picture is the fallback for
  // reduced motion and for the moment before the canvas starts.
  return (
    <div className="magic-footer" aria-hidden="true">
      <div className="starfield" />
      <div className="magic-scene prism">
        <img
          src="/footer/portal.webp"
          srcSet="/footer/portal-960.webp 960w, /footer/portal.webp 1922w"
          sizes="(max-width: 640px) 150vw, 100vw"
          loading="lazy"
          decoding="async"
          width="1922"
          height="818"
          alt=""
        />
        <canvas ref={ref} width="1922" height="818" />
        <img className="screen-mark" src="/tr-logo.png" loading="lazy" alt="" />
        <img className="screen-mark screen-glow" src="/tr-logo.png" loading="lazy" alt="" />
      </div>
    </div>
  )
}
