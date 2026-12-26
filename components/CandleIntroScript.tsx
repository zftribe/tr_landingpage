'use client'

import Script from 'next/script'

/** Loads the candle intro; if the file 404s or is blocked, drop the black overlay lock. */
export function CandleIntroScript() {
  return (
    <Script
      src="/intro/candle-intro.js"
      strategy="afterInteractive"
      onError={() => {
        document.documentElement.classList.remove('intro-on')
      }}
    />
  )
}
