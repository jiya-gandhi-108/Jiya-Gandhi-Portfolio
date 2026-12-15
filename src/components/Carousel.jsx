import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// One slide at a time, with < > buttons on both sides and radio-style dots for the slide number.
export default function Carousel({ items = [], render, label = 'Slides' }) {
  const reduce = useReducedMotion()
  const [[i, dir], setI] = useState([0, 0])
  const n = items.length
  if (!n) return null
  const go = (d) => setI(([k]) => [(k + d + n) % n, d])
  const to = (k) => setI(([cur]) => [k, k > cur ? 1 : -1])

  const arrow = 'grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-bg text-ink transition-colors hover:border-accent hover:text-accent disabled:opacity-30'
  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="flex items-center gap-3 sm:gap-5">
        <button type="button" onClick={() => go(-1)} className={`${arrow} hidden sm:grid`} aria-label="Previous slide" disabled={n < 2}><ChevronLeft size={22} /></button>
        <div className="relative min-w-0 flex-1 overflow-hidden">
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
        <button type="button" onClick={() => go(1)} className={`${arrow} hidden sm:grid`} aria-label="Next slide" disabled={n < 2}><ChevronRight size={22} /></button>
      </div>

      {/* slide number as radio dots (+ arrows on phones) */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(-1)} className={`${arrow} h-10 w-10 sm:hidden`} aria-label="Previous slide"><ChevronLeft size={20} /></button>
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
        <button type="button" onClick={() => go(1)} className={`${arrow} h-10 w-10 sm:hidden`} aria-label="Next slide"><ChevronRight size={20} /></button>
      </div>
    </div>
  )
}
