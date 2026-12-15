import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// One slide at a time, with < > buttons on both sides and radio-style dots for the slide number.
export default function Carousel({ items = [], render, label = 'Slides', arrowTop = '50%', mobileTop = '50%', outside = false }) {
  const reduce = useReducedMotion()
  const [[i, dir], setI] = useState([0, 0])
  const n = items.length
  if (!n) return null
  const go = (d) => setI(([k]) => [(k + d + n) % n, d])
  const to = (k) => setI(([cur]) => [k, k > cur ? 1 : -1])

  // big lime buttons so it's obvious there's more to see
  const arrow = 'grid shrink-0 place-items-center rounded-full bg-accent text-black shadow-[0_0_0_6px_rgba(140,255,46,.15),0_12px_30px_rgba(0,0,0,.5)] transition-transform hover:scale-110 disabled:opacity-30'
  // inside: buttons sit on the slide's edges. outside: they get their own column with a gap.
  const side = outside ? `${arrow} z-20 hidden h-14 w-14 self-start sm:grid` : `${arrow} absolute z-20 hidden h-14 w-14 -translate-y-1/2 sm:grid`
  const next = items[(i + 1) % n]
  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className={outside ? 'flex gap-5 lg:gap-8' : 'relative'}>
        <button type="button" onClick={() => go(-1)} style={outside ? { marginTop: `calc(${arrowTop} - 28px)` } : { top: arrowTop }} className={outside ? side : `${side} left-0 -translate-x-1/2`} aria-label="Previous slide" disabled={n < 2}><ChevronLeft size={26} strokeWidth={2.5} /></button>
        <div className="relative min-w-0 flex-1 overflow-hidden">
          {/* phones: the buttons sit on the card's sides */}
          <button type="button" onClick={() => go(-1)} style={{ top: mobileTop }} className={`${arrow} absolute left-2 z-20 h-10 w-10 -translate-y-1/2 sm:hidden`} aria-label="Previous slide" disabled={n < 2}><ChevronLeft size={20} strokeWidth={2.5} /></button>
          <button type="button" onClick={() => go(1)} style={{ top: mobileTop }} className={`${arrow} absolute right-2 z-20 h-10 w-10 -translate-y-1/2 sm:hidden`} aria-label="Next slide" disabled={n < 2}><ChevronRight size={20} strokeWidth={2.5} /></button>
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div
              key={i}
              custom={dir}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir >= 0 ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir >= 0 ? -60 : 60 }}
              transition={{ duration: 0.45, ease: [0.2, 0.7, 0.1, 1] }}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}`}
            >
              {render(items[i], i)}
            </motion.div>
          </AnimatePresence>
        </div>
        <button type="button" onClick={() => go(1)} style={outside ? { marginTop: `calc(${arrowTop} - 28px)` } : { top: arrowTop }} className={outside ? `${side} animate-nudge` : `${side} right-0 translate-x-1/2 animate-nudge`} aria-label="Next slide" disabled={n < 2}><ChevronRight size={26} strokeWidth={2.5} /></button>
      </div>

      {/* slide number as radio dots */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <div className="flex items-center gap-3" role="radiogroup" aria-label="Choose slide">
          {items.map((_, k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={k === i}
              aria-label={`Slide ${k + 1}`}
              onClick={() => to(k)}
              className={`grid h-5 w-5 place-items-center rounded-full border-2 transition-colors ${k === i ? 'border-accent' : 'border-ink/30 hover:border-ink/60'}`}
            >
              <span className={`h-2 w-2 rounded-full transition-all ${k === i ? 'scale-100 bg-accent' : 'scale-0 bg-transparent'}`} />
            </button>
          ))}
        </div>
      </div>
      {n > 1 && (
        <button type="button" onClick={() => go(1)} className="mx-auto mt-3 block font-mono text-[12px] uppercase tracking-[0.1em] text-ink/55 transition-colors hover:text-accent">
          {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')} · Next: <span className="text-accent">{next.title}</span> →
        </button>
      )}
    </div>
  )
}
