// The whole Christmas theme. It only adds things on top of the page (a class on <html>, snow, portraits
// and stickers), so stop() leaves the normal portfolio exactly as it was.
import './christmas.css'
import { STICKERS } from './stickers'
import { startSnow } from './snow'
import { christmasOn } from './schedule'

const root = document.documentElement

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

// Three Christmas portraits stacked where the normal hero photo is. The hero moves and scales its
// photo as you scroll, so the stack copies that position every time it changes.
function portraits(photo) {
  const el = document.createElement('div')
  el.className = `${photo.className} xm-me`
  el.setAttribute('aria-hidden', 'true')
  ;[1, 2, 3].forEach((n) => {
    const img = new Image()
    img.alt = ''
    img.draggable = false
    img.src = `/christmas/jiya-${n}.webp`
    el.appendChild(img)
  })
  const follow = () => { el.style.cssText = photo.style.cssText }
  follow()
  new MutationObserver(follow).observe(photo, { attributes: true, attributeFilter: ['style'] })
  return el
}

export function start() {
  root.classList.add('xmas')
  const meta = document.querySelector('meta[name="theme-color"]')
  const oldColor = meta?.content
  if (meta) meta.content = '#0b3524'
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
    document.querySelectorAll('#top img[src*="jiya-cutout"]').forEach((photo) => addTo(photo.parentElement, 'me', () => portraits(photo)))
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
    root.classList.toggle('xm-scrolled', p > 0.1) // photo 1 -> 2
    root.classList.toggle('xm-settled', p > 0.62) // content has arrived on the right: photo 2 -> 3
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
