// Falling snow on one fixed canvas. It never catches clicks, and it sleeps when the tab is hidden.
export function startSnow() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  const cv = document.createElement('canvas')
  cv.className = 'xm-snow'
  cv.setAttribute('aria-hidden', 'true')
  document.body.appendChild(cv)
  const ctx = cv.getContext('2d')
  let W = 0, H = 0, flakes = [], raf = 0, last = 0

  const flake = (any) => {
    const z = Math.random() ** 1.6 // 0 far and small, 1 near and big
    return { x: Math.random() * W, y: any ? Math.random() * H : -20, r: 1 + z * 2.6, v: 22 + z * 48, a: 0.35 + z * 0.5,
      sway: 8 + Math.random() * 22, ph: Math.random() * 6.28, crystal: z > 0.86, rot: Math.random() * 3 }
  }
  const size = () => {
    const w = document.documentElement.clientWidth, h = window.innerHeight
    if (w === W && Math.abs(h - H) < 120 && flakes.length) return // ignore the phone address bar
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    W = w; H = h
    cv.width = W * dpr; cv.height = H * dpr
    cv.style.width = `${W}px`; cv.style.height = `${H}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    flakes = Array.from({ length: Math.round(Math.min(95, Math.max(34, W / 15))) }, () => flake(true))
  }
  const draw = (t) => {
    raf = requestAnimationFrame(draw)
    const dt = Math.min(0.05, (t - last) / 1000); last = t
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = ctx.strokeStyle = '#fffdf6'
    ctx.lineCap = 'round'
    flakes.forEach((f, i) => {
      f.y += f.v * dt
      if (f.y > H + 12) flakes[i] = f = flake(false)
      const x = f.x + Math.sin(t / 1700 + f.ph) * f.sway
      ctx.globalAlpha = f.a
      if (f.crystal) {
        const R = f.r * 2.1
        ctx.save(); ctx.translate(x, f.y); ctx.rotate(f.rot + t / 4000); ctx.lineWidth = 1.2
        ctx.beginPath()
        for (let k = 0; k < 6; k++) {
          ctx.rotate(Math.PI / 3)
          ctx.moveTo(0, 0); ctx.lineTo(0, R)
          ctx.moveTo(-R * 0.28, R * 0.85); ctx.lineTo(0, R * 0.55); ctx.lineTo(R * 0.28, R * 0.85)
        }
        ctx.stroke(); ctx.restore()
      } else { ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.29); ctx.fill() }
    })
  }
  const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(draw) } }
  size(); vis()
  window.addEventListener('resize', size)
  document.addEventListener('visibilitychange', vis)
  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', size)
    document.removeEventListener('visibilitychange', vis)
    cv.remove()
  }
}
