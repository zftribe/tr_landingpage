'use client'

import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import './motion.css'

const PlayingContext = createContext(false)
export function useLogoPlaying() {
  return useContext(PlayingContext)
}

export type PlayMode = 'still' | 'interactive' | 'on-open'

/**
 * Play a logo once, then settle on the still markup.
 * Hover (mouse), press (touch/pen) and :focus-visible start it.
 * A second trigger during the play is ignored. Reduced motion never plays.
 * Hiding the tab pauses; coming back resumes. It does not start a play.
 */
export function PlaySlot({
  mode,
  width,
  height,
  label,
  className,
  children,
}: {
  mode: PlayMode
  width: number
  height: number
  /** Name for a mark that is itself the control. Leave empty when a parent link already names it, or when the mark is decorative. */
  label?: string
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLButtonElement | HTMLSpanElement>(null)
  const [going, setGoing] = useState(false)
  useEffect(() => {
    const el: HTMLElement | null = ref.current
    if (!el || mode === 'still') return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return
    let playing = false
    let safety = 0
    const settle = () => {
      playing = false
      el.classList.remove('lm-go', 'lm-paused')
      window.clearTimeout(safety)
      setGoing(false)
    }
    const start = () => {
      if (playing || reduce.matches) return
      playing = true
      el.classList.remove('lm-go')
      void el.offsetWidth
      el.classList.add('lm-go')
      setGoing(true)
      window.clearTimeout(safety)
      safety = window.setTimeout(settle, 4000)
    }
    const onEnd = (event: AnimationEvent) => {
      const target = event.target
      if (!(target instanceof Element) || !target.classList.contains('lm-end')) return
      settle()
    }
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') start()
    }
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') start()
    }
    const host = el.closest('a,button,[data-logo-host]') ?? el
    const onFocus = (event: Event) => {
      const focused = event.target
      if (focused instanceof Element && focused.matches(':focus-visible')) start()
    }
    const onVis = () => {
      if (!playing) return
      el.classList.toggle('lm-paused', document.visibilityState === 'hidden')
    }
    const onReduce = () => { if (reduce.matches) settle() }
    const onSettle = () => settle()
    el.addEventListener('lm-settle', onSettle)
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('animationend', onEnd)
    host.addEventListener('focusin', onFocus)
    document.addEventListener('visibilitychange', onVis)
    reduce.addEventListener('change', onReduce)
    if (mode === 'on-open') start()
    return () => {
      window.clearTimeout(safety)
      el.removeEventListener('lm-settle', onSettle)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('animationend', onEnd)
      host.removeEventListener('focusin', onFocus)
      document.removeEventListener('visibilitychange', onVis)
      reduce.removeEventListener('change', onReduce)
    }
  }, [mode])

  const style = { width, height, aspectRatio: `${width} / ${height}` }
  const cls = className ? `lm-slot ${className}` : 'lm-slot'
  const body = <span className="lm-clip" aria-hidden="true">{children}</span>
  if (label) {
    return (
      <PlayingContext.Provider value={going}>
        <button type="button" ref={ref as RefObject<HTMLButtonElement>} className={cls} style={style} aria-label={label}>
          {body}
        </button>
      </PlayingContext.Provider>
    )
  }
  return (
    <PlayingContext.Provider value={going}>
      <span ref={ref as RefObject<HTMLSpanElement>} className={cls} style={style} aria-hidden="true">
        {body}
      </span>
    </PlayingContext.Provider>
  )
}
