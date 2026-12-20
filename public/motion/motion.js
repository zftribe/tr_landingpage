// Motion · Direction B (georgeasibal.com family). No library, about 3 KB, one easing.
// Off for prefers-reduced-motion: the inline gate never sets html.m-on, so this returns at once.
(() => {
  const root = document.documentElement
  if (!root.classList.contains('m-on')) return
  root.classList.add('m-ready')
  const vh = innerHeight

  // Member mosaic behind the hero (one tile per group photo). Absolutely placed, so no layout shift.
  const home = document.getElementById('home')
  if (home) {
    const wrap = document.createElement('div'), drift = document.createElement('div'), grid = document.createElement('div')
    wrap.className = 'm-mosaic'; wrap.setAttribute('aria-hidden', 'true'); drift.className = 'm-mosaic-drift'; grid.className = 'm-mosaic-grid'
    // One 15 × 8 sheet of ZFT Favorites and Rift group photos, in reading order.
    const cols = 15, rows = 8
    for (let i = 0; i < cols * rows; i++) {
      const tile = document.createElement('i')
      const x = (i % cols) * 100 / (cols - 1)
      const y = Math.floor(i / cols) * 100 / (rows - 1)
      tile.style.setProperty('--tile', `${x}% ${y}%`)
      grid.appendChild(tile)
    }
    drift.appendChild(grid); wrap.appendChild(drift)
    home.prepend(wrap)
  }

  // Count-up for the hero numbers and the TR Score rings. Width is fixed first, so nothing moves.
  const ease = (t) => 1 - Math.pow(1 - t, 3)
  const countUp = (el, to, dec, fmt, ms = 1400, ring) => {
    el.style.minWidth = el.getBoundingClientRect().width + 'px'
    const t0 = performance.now()
    const step = (now) => {
      const p = Math.min(1, (now - t0) / ms), v = to * ease(p)
      el.firstChild.nodeValue = fmt(v.toFixed(dec))
      if (ring) ring.style.setProperty('--v', String(Math.round(ring.dataset.v * ease(p))))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }
  const heroNums = () => document.querySelectorAll('#home .fx-proof b').forEach((b) => {
    const m = b.textContent.match(/^([\d,]+)(\+?)$/)
    if (!m) return
    const to = Number(m[1].replace(/,/g, '')), plus = m[2]
    countUp(b, to, 0, (v) => Number(v).toLocaleString('en-US') + plus, 1600)
  })

  // Hero: plays once the candle intro (if any) has drained away.
  const hero = () => requestAnimationFrame(() => { root.classList.add('m-hero'); setTimeout(heroNums, 450) })
  if (root.classList.contains('intro-on')) {
    const mo = new MutationObserver(() => { if (!root.classList.contains('intro-on')) { mo.disconnect(); setTimeout(hero, 150) } })
    mo.observe(root, { attributes: true, attributeFilter: ['class'] })
  } else hero()

  const legacy = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children'
  const below = (el) => el.getBoundingClientRect().top >= vh && !el.closest(legacy)
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      const el = e.target
      io.unobserve(el)
      el.classList.add('m-in')
      afterIn(el)
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 })
  function afterIn(el) {
      if (el.matches('.tk')) { const r = el.querySelector('.ring'), s = r?.querySelector('span'); if (r && s) { const to = parseFloat(s.firstChild.nodeValue); r.dataset.v = r.style.getPropertyValue('--v'); countUp(s, to, 1, (v) => v, 1200, r) } }
      setTimeout(() => { el.removeAttribute('data-m'); el.removeAttribute('data-mw'); el.style.removeProperty('--m-i') }, 1900)
  }
  // Wiping cards start fully clipped, which IntersectionObserver reads as zero area, so they are
  // watched by position instead (page scroll and the sideways rails).
  const pending = new Set()
  const land = (el) => { pending.delete(el); el.classList.add('m-in'); afterIn(el) }
  let queued = false
  const check = () => {
    queued = false
    for (const el of pending) {
      const r = el.getBoundingClientRect()
      if (r.top < innerHeight * 0.92 && r.bottom > 0 && r.left < innerWidth && r.right > 0 && r.width > 0) land(el)
    }
  }
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(check) } }, { passive: true, capture: true })
  addEventListener('resize', check)
  const tag = (sel, attr) => document.querySelectorAll(sel).forEach((el, i) => {
    if (!below(el) || el.hasAttribute('data-m') || el.hasAttribute('data-mw')) return
    el.setAttribute(attr, ''); el.style.setProperty('--m-i', String(i % 4))
    if (attr === 'data-mw') pending.add(el); else io.observe(el)
  })

  // Section headings rise out of a mask.
  document.querySelectorAll('section h2.heading-lg').forEach((h) => {
    if (!below(h)) return
    const line = document.createElement('span'); line.className = 'm-line'
    while (h.firstChild) line.appendChild(h.firstChild)
    h.appendChild(line); h.classList.add('m-mask'); io.observe(h)
  })
  tag('#republic .text-center > p, #how .text-center > p, #webinars .text-center > p, #youtube .text-center > p, .fx-founder, .hw-cta, .wb-cta, .faq-tabs, #join .container > :not(h2), #students .rv-score, .link-pill', 'data-m')
  tag('.fx-pillars > article, .hwB > li, .as-card, .yt-card, .wxA-card, #exchanges .sxA2, #exchanges .tk-list > .tk', 'data-mw')
  // Exchange tickets that start hidden behind "See all 6" count up when opened.
  document.querySelectorAll('#tk-more .tk').forEach((el) => { if (!el.hasAttribute('data-mw')) { el.setAttribute('data-mw', ''); pending.add(el) } })
  document.querySelector('.tk-morebtn')?.addEventListener('click', () => setTimeout(check, 50))
  check()

  // Republic line: words light up as the paragraph moves up through the screen.
  const para = document.querySelector('#republic .text-center > p')
  if (para) {
    para.classList.add('m-read')
    const words = para.textContent.trim().split(/\s+/)
    para.textContent = ''
    const spans = words.map((w, i) => { const s = document.createElement('span'); s.className = 'm-word'; s.textContent = w; para.append(s); if (i < words.length - 1) para.append(' '); return s })
    let ticking = false
    const light = () => {
      ticking = false
      const r = para.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * 0.88 - r.top) / (innerHeight * 0.45)))
      const k = Math.round(p * spans.length)
      spans.forEach((s, i) => s.classList.toggle('lit', i < k))
    }
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(light) } }, { passive: true })
    light()
  }
})()

// The portraits follow the viewport. The path follows the actual badge positions.
;(() => {
  const people = document.querySelector('.tr-people')
  const path = document.querySelector('#how .hwB')
  const join = document.querySelector('#join')
  if (!people || !path || !join) return
  const portraits = [...people.querySelectorAll('img')]
  const badges = [...path.children]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const mobile = matchMedia('(max-width:900px)')
  const clamp = x => Math.min(1, Math.max(0, x))
  let frame = 0
  function shift(x,y) {
    portraits.forEach((el,i) => {
      const depth = 6 + (i%3)*6
      el.style.setProperty('--dx', x*depth+'px')
      el.style.setProperty('--dy', y*depth+'px')
    })
  }
  people.addEventListener('pointermove', e => {
    if (reduced.matches || mobile.matches || e.pointerType !== 'mouse') return
    const r = people.getBoundingClientRect()
    shift((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)
  })
  people.addEventListener('pointerleave', () => shift(0,0))
  function paint() {
    frame = 0
    const height = innerHeight
    const still = reduced.matches
    const center = people.getBoundingClientRect()
    const track = path.getBoundingClientRect()
    const horizon = join.getBoundingClientRect()
    const vertical = mobile.matches
    const positions = badges.map(el => vertical ? el.offsetTop : el.offsetLeft)
    const length = positions.at(-1) - positions[0] || 1
    if (still || (center.top < height && center.bottom > 0)) {
      const p = still ? 0 : clamp((height - center.top) / (height + center.height)) - .5
      portraits.forEach((el, i) => {
        const depth = 1 + (i % 3) * .5
        const y = p * depth * (vertical ? 20 : 64)
        const x = p * depth * (i < 5 ? -1 : 1) * (vertical ? 0 : 35)
        el.style.translate = x + 'px ' + y + 'px'
      })
    }
    const progress = still ? 1 : vertical ? clamp((height * .63 - track.top - 42) / length)
      : clamp((height * .83 - track.top) / (height * .44))
    path.style.setProperty('--rail', length + 'px')
    path.style.setProperty('--journey', progress)
    badges.forEach((el,i) => el.classList.toggle('reached', progress >= (positions[i]-positions[0])/length - .02))
    const light = still ? 1 : clamp((height - horizon.top) / (height * .9))
    join.style.setProperty('--rise', (1-light)*76+'px')
    join.style.setProperty('--light', light)
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(paint) }
  addEventListener('scroll', schedule, { passive:true })
  addEventListener('resize', schedule)
  reduced.addEventListener('change', schedule)
  new ResizeObserver(schedule).observe(path)
  paint()
})()
