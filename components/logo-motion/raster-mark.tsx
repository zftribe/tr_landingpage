'use client'

import { useEffect, useRef } from 'react'
import './motion.css'

/**
 * Blueprint, Technical Intensive and Pathfinders: the locked animations (Blueprint B Strike,
 * TI A Draft, Pathfinders A Assemble) as a short video until artist vectors exist (HQ #221).
 * The poster is the locked end frame, so the resting mark is the still and no JS still shows it.
 * Hover (mouse), press (touch/pen) and :focus-visible play it once; the video then holds its
 * last frame, which is the poster. No loop, no autoplay, preload="none". Reduced motion never plays.
 */
export type RasterId = 'blueprint' | 'ti' | 'pathfinders'

export function RasterMark({ id, size }: { id: RasterId; size: number }) {
  const slot = useRef<HTMLSpanElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const el = slot.current
    const v = video.current
    if (!el || !v) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let playing = false
    const start = () => {
      if (playing || reduce.matches) return
      playing = true
      v.currentTime = 0
      v.play().catch(() => { playing = false })
    }
    const onEnded = () => { playing = false }
    const onEnter = (e: PointerEvent) => { if (e.pointerType === 'mouse') start() }
    const onDown = (e: PointerEvent) => { if (e.pointerType !== 'mouse') start() }
    const host = el.closest('a,button') ?? el
    const onFocus = (e: Event) => {
      const t = e.target
      if (t instanceof Element && t.matches(':focus-visible')) start()
    }
    const onVis = () => {
      if (!playing) return
      if (document.visibilityState === 'hidden') v.pause()
      else v.play().catch(() => {})
    }
    const onReduce = () => {
      if (!reduce.matches || !playing) return
      v.pause()
      if (Number.isFinite(v.duration)) v.currentTime = v.duration
      playing = false
    }
    v.addEventListener('ended', onEnded)
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerdown', onDown)
    host.addEventListener('focusin', onFocus)
    document.addEventListener('visibilitychange', onVis)
    reduce.addEventListener('change', onReduce)
    return () => {
      v.removeEventListener('ended', onEnded)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerdown', onDown)
      host.removeEventListener('focusin', onFocus)
      document.removeEventListener('visibilitychange', onVis)
      reduce.removeEventListener('change', onReduce)
    }
  }, [])
  const base = `/logos/motion/${id}`
  return (
    <span ref={slot} className="lm-slot lm-raster" style={{ width: size, height: size, aspectRatio: '1 / 1' }} aria-hidden="true">
      <video
        ref={video}
        className="lm-raster-video"
        width={size}
        height={size}
        poster={`${base}-end.webp`}
        muted
        playsInline
        preload="none"
        disablePictureInPicture
        tabIndex={-1}
      >
        <source src={`${base}.webm`} type="video/webm" />
        <source src={`${base}.mp4`} type="video/mp4" />
      </video>
    </span>
  )
}
