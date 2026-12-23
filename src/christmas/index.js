// The whole Christmas theme. It only adds things on top of the page (a class on <html>, snow, lights
// and stickers), so stop() leaves the normal portfolio exactly as it was.
import './christmas.css'
import { STICKERS } from './stickers'
import { startSnow } from './snow'
import { christmasOn } from './schedule'

const root = document.documentElement
const COLORS = ['#ff4b3e', '#ffc857', '#3fbf6f', '#fff3d6']

function sticker(s) {
  const el = document.createElement('span')
  el.className = `xm-st ${s.m ? '' : 'xm-desk'} ${s.wide ? 'xm-wide' : ''} ${s.show ? `xm-${s.show}` : ''}`
  el.setAttribute('aria-hidden', 'true')
  const put = (p, [w, pos]) => {
    el.style.setProperty(`--${p}w`, `${w}px`)
    ;['left', 'right', 'top', 'bottom', 'marginLeft'].forEach((k) => pos[k] && el.style.setProperty(`--${p}${k}`, pos[k]))
  }
  put('d', s.d)
  if (s.m) put('m', s.m)
  el.style.setProperty('--rot', `${s.rot || 0}deg`)
  const img = new Image()
  img.alt = ''
  img.draggable = false
  img.decoding = 'async'
  img.src = `/christmas/${s.img}.webp`
  if (s.move) img.className = `xm-${s.move}`
  el.appendChild(img)
  return el
}

// string lights that hang from the top bar
function lights() {
  const n = 30, step = 48, w = n * step
  let wire = 'M0 2', bulbs = ''
  for (let i = 0; i < n; i++) {
    const x = i * step
    wire += ` Q${x + step / 2} 17 ${x + step} 2`
    bulbs += `<g style="--c:${COLORS[i % 4]};animation-delay:${-((i * 7) % 10) * 0.32}s"><rect x="${x + 21.5}" y="8" width="5" height="5" rx="1" fill="#20392c"/><path d="M${x + 24} 12c4 3 4.6 7 0 12c-4.6-5-4-9 0-12z"/></g>`
  }
  const el = document.createElement('div')
  el.className = 'xm-lights'
  el.setAttribute('aria-hidden', 'true')
  const svg = `<svg width="${w}" height="28" viewBox="0 0 ${w} 28"><path d="${wire}" fill="none" stroke="#2f5140" stroke-width="1.6"/>${bulbs}</svg>`
  el.innerHTML = svg + svg
  return el
}

export function start() {
  root.classList.add('xmas')
  const meta = document.querySelector('meta[name="theme-color"]')
  const oldColor = meta?.content
  if (meta) meta.content = '#06170f'
  const stopSnow = startSnow()
  const added = new Set()

  const addTo = (host, key, make) => {
    if ([...host.children].some((c) => c.dataset.xm === key)) return
    const el = make()
    el.dataset.xm = key
    host.dataset.xmHost = ''
    host.appendChild(el)
    added.add(el)
  }
  const place = () => {
    added.forEach((el) => { if (!el.isConnected) added.delete(el) })
    STICKERS.forEach((s, i) => document.querySelectorAll(s.on).forEach((host) => addTo(host, String(i), () => sticker(s))))
    const bar = document.querySelector('header.fixed')
    if (bar) addTo(bar, 'lights', lights)
  }
  // pages mount and unmount as you navigate, so look again whenever the page changes
  let raf = 0
  const mo = new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; place() }) })
  mo.observe(document.getElementById('root'), { childList: true, subtree: true })
  place()

  // hero stickers swap as the hero scrolls from its first view to its second
  const onScroll = () => {
    const hero = document.getElementById('top')
    if (!hero) return
    const p = -hero.getBoundingClientRect().top / Math.max(1, hero.offsetHeight - window.innerHeight)
    root.classList.toggle('xm-scrolled', p > 0.08)
    root.classList.toggle('xm-settled', p > 0.62)
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  const stop = () => {
    clearInterval(timer)
    mo.disconnect()
    cancelAnimationFrame(raf)
    window.removeEventListener('scroll', onScroll)
    stopSnow()
    added.forEach((el) => el.remove())
    document.querySelectorAll('[data-xm-host]').forEach((el) => delete el.dataset.xmHost)
    root.classList.remove('xmas', 'xm-scrolled', 'xm-settled')
    if (meta) meta.content = oldColor
  }
  // a tab left open past the end date switches back by itself (?christmas=on previews stay on)
  const preview = window.location.search.includes('christmas=on')
  const timer = setInterval(() => { if (!preview && !christmasOn()) stop() }, 30000)
  return stop
}
