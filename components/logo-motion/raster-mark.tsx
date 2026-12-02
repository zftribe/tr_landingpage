'use client'

import { useEffect, useRef } from 'react'
import './motion.css'

/**
 * Blueprint, Technical Intensive and Pathfinders: the locked animations (Blueprint B Strike,
 * TI A Draft, Pathfinders A Assemble) as a short video until artist vectors exist (HQ #221).
 * The resting mark is an <img> of the clip's own last frame laid over the video, so rest and
 * settled are the same pixels (a <video> poster and a decoded frame render slightly differently).
 * No JS shows that still. Hover (mouse), press (touch/pen) and :focus-visible play the clip once
 * under it; when it ends the still comes back. No loop, no autoplay, preload="none".
 * Reduced motion never plays.
 */
export type RasterId = 'blueprint' | 'ti' | 'pathfinders'

export function RasterMark({ id, size }: { id: RasterId; size: number }) {
  const slot = useRef<HTMLSpanElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const still = useRef<HTMLImageElement>(null)
  useEffect(() => {
    const el = slot.current
    const v = video.current
    const img = still.current
    if (!el || !v || !img) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let playing = false
    const settle = () => {
      playing = false
      img.style.visibility = ''
    }
    const start = () => {
      if (playing || reduce.matches) return
      playing = true
      v.currentTime = 0
      v.play().catch(settle)
    }
    // Hide the still only once real frames are showing, so a slow load never flashes empty.
    const onPlaying = () => { if (playing) img.style.visibility = 'hidden' }
    const onEnded = () => settle()
    const onEnter = (e: PointerEvent) => { if (e.pointerType === 'mouse') start() }
    const onDown = (e: PointerEvent) => { if (e.pointerType !== 'mouse') start() }
    const host = el.closest('a,button,[data-logo-host]') ?? el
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
      settle()
    }
    v.addEventListener('ended', onEnded)
    v.addEventListener('playing', onPlaying)
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerdown', onDown)
    host.addEventListener('focusin', onFocus)
    document.addEventListener('visibilitychange', onVis)
    reduce.addEventListener('change', onReduce)
    return () => {
      v.removeEventListener('ended', onEnded)
      v.removeEventListener('playing', onPlaying)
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
      <img ref={still} className="lm-raster-still" src={`${base}-end.webp`} alt="" width={size} height={size} decoding="async" />
    </span>
  )
}
