/* Magic Internet Money footer banner for plain HTML pages (the Yield Tracker).
   Same art and motion as components/MagicFooter.tsx on the landing page: canvas capped at
   ~25fps, started only near the viewport, paused off screen, in background tabs and for
   reduced motion (the still picture stays). Mount: <div class="magic-footer" data-magic-footer></div> */
(function () {
  var host = document.querySelector('[data-magic-footer]')
  if (!host) return
  host.setAttribute('aria-hidden', 'true')
  host.innerHTML =
    '<div class="starfield"></div><div class="magic-scene prism">' +
    '<img src="/footer/portal.webp" srcset="/footer/portal-960.webp 960w, /footer/portal.webp 1922w" sizes="(max-width: 640px) 150vw, 100vw" loading="lazy" decoding="async" width="1922" height="818" alt="">' +
    '<canvas width="1922" height="818"></canvas>' +
    '<img class="screen-mark" src="/tr-logo.png" loading="lazy" alt=""><img class="screen-mark screen-glow" src="/tr-logo.png" loading="lazy" alt="">' +
    '</div>'
  var canvas = host.querySelector('canvas')
  var ctx = canvas.getContext && canvas.getContext('2d')
  if (!ctx || !('IntersectionObserver' in window)) return
  function warp(v, c, n) {
    var h = v < c ? c : n - c, t = Math.abs(v - c) / h
    return c + Math.sign(v - c) * h * (0.84 * t + 0.16 * Math.pow(t, 4))
  }
  function X(x) { return warp(x, 912, 1922) }
  function Y(y) { return warp(y, 380, 818) }
  var seed = 1337
  function rand() { return (seed = (seed * 16807) % 2147483647) / 2147483647 }
  var motes = []
  for (var m = 0; m < 46; m++) motes.push([rand(), rand(), rand(), rand()])
  var glints = [[657, 187], [902, 627], [1380, 585], [811, 380], [981, 320], [717, 535]]
  var reduced = matchMedia('(prefers-reduced-motion: reduce)')
  var handle = 0, visible = false, start = 0, last = 0
  function flash(x, y, r, a) {
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = '#ffdf94'; ctx.beginPath()
    for (var j = 0; j < 8; j++) {
      var l = j % 2 ? r * 0.11 : j % 4 ? r * 0.8 : r
      ctx.lineTo(Math.cos((j * Math.PI) / 4) * l, Math.sin((j * Math.PI) / 4) * l)
    }
    ctx.closePath(); ctx.fill(); ctx.restore()
  }
  function draw(time) {
    handle = requestAnimationFrame(draw)
    var gap = time - last
    if (gap < 40) return
    last = gap > 200 ? time : time - (gap % 40)
    var t = (time - start) * 0.001
    ctx.clearRect(0, 0, 1922, 818)
    ctx.globalCompositeOperation = 'lighter'
    var g = ctx.createRadialGradient(912, 380, 4, 912, 380, 154)
    g.addColorStop(0, '#ffefab'); g.addColorStop(0.35, '#ffac331f'); g.addColorStop(1, '#ff9e0000')
    ctx.globalAlpha = 0.56 + 0.35 * Math.sin(t * 2.6)
    ctx.fillStyle = g
    ctx.fillRect(754, 222, 316, 316)
    for (var i = 0; i < motes.length; i++) {
      var u = motes[i][0], v = motes[i][1], w = motes[i][2], z = motes[i][3]
      var p = 1 - ((t * (0.095 + z * 0.12) + v) % 1), dir = u > 0.5 ? 1 : -1
      var x = 912 + dir * (420 + w * 650) * p
      var y = 379 + Math.min(1, p * 4) * (75 * Math.sin(p * 6 + w * 3) + z * 100) - p * (50 + u * 220)
      ctx.globalAlpha = Math.sin(p * Math.PI) * (0.45 + 0.5 * z)
      ctx.fillStyle = w > 0.5 ? '#fff5c1' : '#ffb435'
      ctx.beginPath(); ctx.arc(X(x), Y(y), 0.7 + z * 2.1, 0, 2 * Math.PI); ctx.fill()
    }
    for (var k = 0; k < glints.length; k++) {
      var a = Math.pow(Math.max(0, Math.sin(t * 1.95 + k * 8.1)), 14)
      if (a > 0.01) flash(X(glints[k][0]), Y(glints[k][1]), 4 + 9 * a, a * 0.66)
    }
  }
  function update() {
    cancelAnimationFrame(handle)
    if (visible && !reduced.matches && !document.hidden) {
      start = performance.now(); handle = requestAnimationFrame(draw)
    } else ctx.clearRect(0, 0, 1922, 818)
  }
  new IntersectionObserver(function (e) { visible = e[0].isIntersecting; update() }, { rootMargin: '200px 0px' }).observe(canvas)
  if (reduced.addEventListener) reduced.addEventListener('change', update)
  document.addEventListener('visibilitychange', update)
})()
