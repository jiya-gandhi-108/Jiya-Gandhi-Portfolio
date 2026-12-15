import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { MaskHeading } from './Motion'
import { CategoryTag, initials } from './Projects'
import { onImgError } from '../lib/data'

// "My coding world": every project on a U-shaped arc. The section pins while you scroll; scrolling
// moves the cards down a big dashed circle on the right, and the one in the middle sits straight
// and in focus while its details show on the left. Projects that aren't in "Projects I've
// delivered" come first. Every card carries its category tag.
const PER = 50 // vh of scrolling per project
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const toList = (v) => (Array.isArray(v) ? v : String(v || '').split(/[,|]/).map((s) => s.trim()).filter(Boolean))
const pad = (n) => String(n).padStart(2, '0')

export default function CodingWorld({ projects = [] }) {
  // not-featured first (AI, then websites, then dashboards, each in category_order),
  // then the featured ones (in featured order)
  const list = useMemo(() => {
    const rank = { ai: 0, websites: 1, dashboards: 2 }
    const rest = projects.filter((p) => !p.featured)
      .sort((a, b) => (rank[a.category] ?? 9) - (rank[b.category] ?? 9) || (a.category_order ?? 99) - (b.category_order ?? 99))
    const feat = projects.filter((p) => p.featured).sort((a, b) => (a.featured_order ?? 99) - (b.featured_order ?? 99))
    return [...rest, ...feat]
  }, [projects])
  const n = list.length
  const secRef = useRef(null)
  const pinRef = useRef(null)
  const txtRef = useRef(null)
  const trackRef = useRef(null)
  const cards = useRef([])
  const [cur, setCur] = useState(0)
  const [shown, setShown] = useState(0) // what the text panel shows (changes after its fade-out)
  const [out, setOut] = useState(false)

  // text panel: fade out, swap, fade in
  useEffect(() => {
    if (cur === shown) return
    setOut(true)
    const id = setTimeout(() => { setShown(cur); setOut(false) }, 230)
    return () => clearTimeout(id)
  }, [cur]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!n) return
    let raf = 0, lastI = -1

    const layout = () => {
      raf = 0
      const sec = secRef.current, pin = pinRef.current
      if (!sec || !pin) return
      const r = sec.getBoundingClientRect()
      const prog = clamp(-r.top / Math.max(1, sec.offsetHeight - window.innerHeight))
      const f = prog * (n - 1)
      const W = pin.clientWidth, H = pin.clientHeight, mob = W < 820
      pin.classList.toggle('is-mob', mob)
      const R = mob ? W * 0.95 : H * 0.8, x0 = W * 0.6, cx = x0 + R, cy = H / 2
      const w = mob ? Math.min(W * 0.64, 360) : Math.min(W * 0.3, 470), h = w * 0.7, step = mob ? 0.7 : 0.46
      const panelTop = mob && txtRef.current ? txtRef.current.offsetTop : 0
      const yc = mob ? Math.max(40 + h / 2, (40 + panelTop) / 2 + R * (1 - Math.cos(step)) * 0.45) : 0
      const tr = trackRef.current
      if (tr) { tr.style.display = mob ? 'none' : ''; tr.style.left = `${cx - R}px`; tr.style.top = `${cy - R}px`; tr.style.width = tr.style.height = `${R * 2}px` }
      const i = Math.round(f)
      if (i !== lastI) { lastI = i; setCur(i) }
      cards.current.forEach((a, k) => {
        if (!a) return
        const th = (k - f) * step, at = Math.abs(th)
        if (at > (mob ? 1.05 : 1.9)) { a.style.opacity = 0; a.style.visibility = 'hidden'; return }
        a.style.visibility = 'visible'
        const x = mob ? W / 2 + R * Math.sin(th) : cx - R * Math.cos(th)
        const y = mob ? yc - R * (1 - Math.cos(th)) : cy + R * Math.sin(th)
        const s = 1 - Math.min(at, 1.6) * (mob ? 0.3 : 0.36)
        a.style.width = `${w}px`; a.style.height = `${h}px`
        a.style.transform = `translate(${x - w / 2}px, ${y - h / 2}px) rotate(${(mob ? th : -th) * 16}deg) scale(${s})`
        a.style.opacity = mob ? clamp((1.05 - at) * 4) : clamp(1.75 - at)
        a.style.zIndex = 100 - Math.round(at * 20)
        a.classList.toggle('is-c', at < 0.2)
      })
    }
    const req = () => { if (!raf) raf = requestAnimationFrame(layout) }
    layout()
    window.addEventListener('scroll', req, { passive: true })
    window.addEventListener('resize', req)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', req); window.removeEventListener('resize', req) }
  }, [n])

  if (!n) return null
  const p = list[shown]
  const checks = toList(p.stack).slice(0, 4)

  return (
    <section id="archive" className="pt-16 sm:pt-24">
      <div className="wrap">
        <MaskHeading text="My coding world" accent={[1]} />
        <p className="mt-5 max-w-lg text-base text-ink/65">All {n} builds. Keep scrolling to move through them, click a card to open it.</p>
      </div>

      <div ref={secRef} className="relative mt-6" style={{ height: `${100 + (n - 1) * PER}vh` }}>
        <div ref={pinRef} className="cw sticky top-0 h-[100svh] overflow-hidden">
          <span ref={trackRef} aria-hidden className="pointer-events-none absolute z-[1] rounded-full border border-dashed border-ink/15" />

          {/* text panel */}
          <div ref={txtRef} className="cw-txt absolute z-[200] lg:z-[3]">
            <div className={`transition-[opacity,transform] duration-[450ms] ease-[cubic-bezier(.2,.7,.1,1)] ${out ? 'translate-y-4 opacity-0' : 'opacity-100'}`} aria-live="polite">
              <h3 className="h-card text-[clamp(1.7rem,2.8vw,2.6rem)]">{p.title}</h3>
              {p.tag && <p className="mt-2 text-[15px] text-muted">{[p.tag, p.year].filter(Boolean).join(' · ')}</p>}
              <p className="cw-desc mt-4 text-[15.5px] leading-relaxed text-ink/75">{p.summary || p.subtitle}</p>
              {checks.length > 0 && (
                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[14.5px] text-ink/75">
                  {checks.map((c) => <li key={c} className="truncate before:mr-2 before:font-700 before:text-accent before:content-['✓']">{c}</li>)}
                </ul>
              )}
              <Link to={`/project/${p.id}`} className="btn-primary mt-6">View project <ArrowUpRight size={16} /></Link>
            </div>
          </div>

          {/* cards on the arc */}
          <div>
            {list.map((proj, k) => (
              <Link
                key={proj.id}
                ref={(el) => { cards.current[k] = el }}
                to={`/project/${proj.id}`}
                aria-label={`Open ${proj.title}`}
                tabIndex={k === cur ? 0 : -1}
                className="cw-card group absolute left-0 top-0 overflow-hidden rounded-[22px] border border-line bg-graphite shadow-[0_26px_60px_rgba(0,0,0,.55)] will-change-transform"
                style={{ opacity: 0 }}
              >
                {proj.image_url ? (
                  <img src={proj.image_url} onError={onImgError(proj)} alt="" loading="lazy" draggable={false} style={{ objectPosition: proj.image_position || 'top' }} className="h-full w-full object-cover" />
                ) : (
                  <div className="grid h-full place-items-center"><span className="font-display text-6xl font-900 text-line">{initials(proj.title)}</span></div>
                )}
                <CategoryTag project={proj} className="absolute left-3 top-3" />
                <span className="cw-name absolute bottom-3 left-4 right-4 truncate font-display text-[15px] font-700 text-white [text-shadow:0_2px_12px_rgba(0,0,0,.8)]">{proj.title.split(':')[0]}</span>
              </Link>
            ))}
          </div>

          <div className="cw-count absolute z-[3] font-display text-xl text-muted">
            <b className="text-[34px] font-700 text-ink">{pad(cur + 1)}</b> / {pad(n)}
          </div>
        </div>
      </div>
    </section>
  )
}
