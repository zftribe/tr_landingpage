'use client'

import { useEffect } from 'react'
import '../app/tr-click.css'

/**
 * Plays the header mark once after a real trigger. The still SVG is already
 * in the server HTML. This adds no element, so it cannot shift the layout.
 * No mask ids in TR-B, so there is nothing for useId to uniquify.
 */
export function HeaderLogoMotion() {
  useEffect(() => {
    const host = document.querySelector<HTMLElement>('a.nav-brand.tr-motion')
    if (!host) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let playing = false

    const settle = () => {
      host.classList.remove('tr-go', 'tr-paused')
      playing = false
    }

    const play = () => {
      if (playing || reduced.matches) return
      playing = true
      host.classList.remove('tr-go', 'tr-paused')
      // Restart the animation cleanly if a previous play just settled.
      void host.offsetWidth
      host.classList.add('tr-go')
    }

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      play()
    }

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      play()
    }

    const onFocus = () => {
      // Mouse click focuses the link without :focus-visible, so it must not
      // start a second play. Keyboard focus does.
      requestAnimationFrame(() => {
        if (!host.isConnected) return
        if (host.matches(':focus-visible')) play()
      })
    }

    const onAnimEnd = (event: AnimationEvent) => {
      if (event.animationName !== 'trBfl') return
      if (event.target !== host.querySelector('.tr-click .fl')) return
      settle()
    }

    const onHide = () => {
      if (!playing) return
      if (document.hidden) host.classList.add('tr-paused')
      else host.classList.remove('tr-paused')
    }

    const onReduce = () => {
      if (reduced.matches) settle()
    }

    host.addEventListener('pointerenter', onEnter)
    host.addEventListener('pointerdown', onDown)
    host.addEventListener('focus', onFocus)
    host.addEventListener('animationend', onAnimEnd)
    document.addEventListener('visibilitychange', onHide)
    reduced.addEventListener('change', onReduce)

    return () => {
      host.removeEventListener('pointerenter', onEnter)
      host.removeEventListener('pointerdown', onDown)
      host.removeEventListener('focus', onFocus)
      host.removeEventListener('animationend', onAnimEnd)
      document.removeEventListener('visibilitychange', onHide)
      reduced.removeEventListener('change', onReduce)
    }
  }, [])

  return null
}
