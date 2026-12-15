import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, Download, Github, Linkedin, MapPin } from 'lucide-react'

const EASE = [0.2, 0.7, 0.1, 1]
const STATS_H = 118 // height the '15+ / location' block opens up to (desktop)
const M_STATS_H = 84 // same, mobile
const clamp01 = (v) => Math.min(1, Math.max(0, v))
const lerp = (a, b, k) => a + (b - a) * k
// 'AI Automation Engineer' -> ['AI Automation', 'Engineer'] so the roles stack in four lines
const splitLast = (str = '') => { const i = str.lastIndexOf(' '); return i > 0 ? [str.slice(0, i), str.slice(i + 1)] : [str] }

// The hero is a pinned, two-stage scroll:
//   stage 1  : colour photo in the centre, "JIYA GANDHI" in one line behind it at the top,
//              and the headline + buttons sitting small in the bottom-left corner
//   scrolling: the name fades up. The photo slides centre -> left, the headline block slides to the
//              right and the roles, "15+ client projects" and the location open up above/inside it
// Hover (desktop): a circle around the cursor swaps lime <-> white on the TEXT only. The photo sits
// above the name and is never affected.

function useCursorOn(setting) {
  return useMemo(() => {
    if (typeof window === 'undefined' || setting === 'none') return false
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return fine && !reduce
  }, [setting])
}

// font-size that makes `text` fill `ratio` of the box width on one line
function useFitText(boxRef, measureRef, ratio, deps = []) {
  const [size, setSize] = useState(null)
  useLayoutEffect(() => {
    const fit = () => {
      const box = boxRef.current, m = measureRef.current
      if (!box || !m || !box.clientWidth || !m.offsetWidth) return
      setSize((100 * box.clientWidth * ratio) / m.offsetWidth)
    }
    fit()
    const ro = new ResizeObserver(fit)
    if (boxRef.current) ro.observe(boxRef.current)
    document.fonts?.ready?.then(fit)
    return () => ro.disconnect()
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps
  return size
}

// minimal GitHub / LinkedIn links
function Socials({ profile, tab, className = '' }) {
  const cls = 'grid h-11 w-11 place-items-center rounded-full border border-ink/20 bg-bg/70 text-ink/80 transition-colors hover:border-accent hover:text-accent'
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {profile.github_url && <a href={profile.github_url} target="_blank" rel="noreferrer" tabIndex={tab} aria-label="GitHub" className={cls}><Github size={17} /></a>}
      {profile.linkedin_url && <a href={profile.linkedin_url} target="_blank" rel="noreferrer" tabIndex={tab} aria-label="LinkedIn" className={cls}><Linkedin size={17} /></a>}
    </div>
  )
}

const nameCls = 'block select-none whitespace-nowrap font-display font-900 uppercase leading-[0.8] tracking-[-0.045em]'

export default function Hero({ profile, started }) {
  const reduce = useReducedMotion()
  const cursorOn = useCursorOn(profile.heroCursor)
  const runway = useRef(null)
  const cardRef = useRef(null)
  const rolesRef = useRef(null)
  const lowerRef = useRef(null)
  const mCardRef = useRef(null)
  const mRolesRef = useRef(null)
  const mHeadRef = useRef(null)
  const mBtnsRef = useRef(null)
  const measureRef = useRef(null)
  const fullName = `${profile.first} ${profile.last}`
  const nameSize = useFitText(cardRef, measureRef, 0.95, [fullName])
  const mNameSize = useFitText(mCardRef, measureRef, 0.92, [fullName])

  const { scrollYProgress: p } = useScroll({ target: runway, offset: ['start start', 'end end'] })
  const t = (input, output) => useTransform(p, input, output) // eslint-disable-line react-hooks/rules-of-hooks

  // the one-line name fades and drifts up
  const nameOpacity = t([0, 0.28], [1, 0])
  const nameY = t([0, 0.32], [0, -110])
  const hintOpacity = t([0, 0.1], [1, 0])
  // photo: centre -> left (desktop), centre -> top and smaller (mobile)
  const imgLeft = t([0.12, 0.58], ['50%', '25%'])
  const imgScale = t([0.12, 0.58], [1, 0.9])
  // lower block (headline + buttons): small in the bottom-left corner -> right side, full size
  const colLeft = t([0.12, 0.6], ['2.5%', '52%'])
  const colBottom = t([0.45, 0.66], ['4%', '13%'])
  const colScale = t([0.12, 0.6], [0.82, 1])
  // the 15+ / location block opens up inside the column once it has arrived
  const statsH = t([0.5, 0.72], [0, STATS_H])
  const statsO = t([0.58, 0.74], [0, 1])
  const mStatsH = t([0.45, 0.68], [0, M_STATS_H])
  // roles: hidden in stage 1, rise into place above the headline
  const rolesO = t([0.3, 0.56], [0, 1])
  const rolesRise = t([0.3, 0.62], [60, 0])
  const mRolesMax = t([0.15, 0.45], ['0vw', '40vw'])
  const mRolesO = t([0.22, 0.45], [0, 1])
  // mobile photo: shrinks only as much as needed to sit right above the final text block
  const mdims = useMotionValue({ H: 0, top: 0 })
  const mScale = (d) => (d.H ? Math.min(1.1, Math.max(0.5, (d.top - d.H * 0.02 - 14) / (d.H * 0.54))) : 0.6)
  const kM = (v) => clamp01((v - 0.12) / 0.43)
  const mImgScale = useTransform([p, mdims], ([v, d]) => lerp(1, mScale(d), kM(v)))
  const mImgTop = useTransform([p, mdims], ([v, d]) => lerp(d.H * 0.2, d.H * 0.02, kM(v)))
  const mImgLeft = useTransform([p, mdims], ([v, d]) => `${lerp(50, 50 - (1 - Math.min(1, mScale(d))) * 40, kM(v))}%`)

  // roles end position depends on the card size, so we measure the card and the blocks
  const dims = useMotionValue({ W: 0, H: 0, rw: 0, rh: 0, low: 0 })
  const s2 = (d) => Math.min(1, (d.W * 0.45) / (d.rw || 1))
  const rolesScale = useTransform(dims, (d) => s2(d))
  const rolesLeft = useTransform(dims, (d) => d.W * 0.52)
  const rolesTop = useTransform([rolesRise, dims], ([r, d]) => d.H * 0.87 - d.low - 36 - d.rh * s2(d) + r)
  useLayoutEffect(() => {
    const measure = () => {
      const c = cardRef.current, r = rolesRef.current, l = lowerRef.current
      if (!c || !r || !l || !c.clientWidth) return
      dims.set({ W: c.clientWidth, H: c.clientHeight, rw: r.offsetWidth, rh: r.offsetHeight, low: (l.offsetHeight - statsH.get() + STATS_H) })
    }
    const measureMobile = () => {
      const c = mCardRef.current
      if (!c || !c.clientHeight || !mRolesRef.current) return
      const H = c.clientHeight
      const textH = mRolesRef.current.scrollHeight + 12 + mHeadRef.current.offsetHeight + M_STATS_H + 16 + mBtnsRef.current.offsetHeight
      mdims.set({ H, top: H - 20 - textH })
    }
    const all = () => { measure(); measureMobile() }
    all()
    const ro = new ResizeObserver(all)
    if (cardRef.current) ro.observe(cardRef.current)
    if (mCardRef.current) ro.observe(mCardRef.current)
    document.fonts?.ready?.then(all)
    return () => ro.disconnect()
  }, [dims, mdims, statsH])

  const intro = (delay = 0, y = 30) => ({
    initial: { opacity: 0, y: reduce ? 0 : y },
    animate: started ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8, delay, ease: EASE },
  })

  const onMove = (e) => {
    const el = cardRef.current
    if (!el || !cursorOn) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  const setRadius = (v) => cursorOn && cardRef.current?.style.setProperty('--r', v)

  const head = profile.headline || []
  const roles = profile.roles || []

  // the name in one line, rendered twice on desktop (lime base + white copy under the cursor circle)
  const Name = ({ white = false }) => (
    <motion.span aria-hidden style={{ opacity: nameOpacity, y: nameY, x: '-50%', fontSize: nameSize || '13vw' }}
      className={`${nameCls} absolute left-1/2 top-[8%] ${white ? 'text-ink' : 'text-accent'}`}>
      {fullName}
    </motion.span>
  )

  // Desktop hero text. Rendered twice: the real layer, and (swap) a copy where lime and white trade
  // places, shown only inside the cursor circle. The copy has no refs and invisible buttons.
  const HeroText = ({ swap = false }) => {
    const A = swap ? 'text-ink' : 'text-accent' // "lime" slot
    const B = swap ? 'text-accent' : 'text-ink' // "white" slot
    return (
      <>
        <motion.div aria-hidden style={{ opacity: hintOpacity }} className={`mono absolute bottom-[4%] right-[3%] text-sm ${swap ? 'text-accent' : 'text-ink/60'}`}>
          scroll ↓
        </motion.div>

        {/* roles: hidden at first, rise into place above the headline */}
        <motion.p
          ref={swap ? undefined : rolesRef}
          aria-hidden={swap || undefined}
          style={{ left: rolesLeft, top: rolesTop, scale: rolesScale, opacity: rolesO }}
          className="absolute w-max origin-top-left font-display text-[clamp(2.4rem,4.4vw,4.8rem)] font-900 uppercase leading-[1.06] tracking-[-0.035em]"
        >
          {splitLast(roles[0]).map((l) => <span key={l} className={`block ${A}`}>{l}</span>)}
          {splitLast(`& ${roles[1]}`).map((l) => <span key={l} className={`block ${B}`}>{l}</span>)}
        </motion.p>

        {/* headline + buttons: small in the bottom-left corner, then slides right and grows */}
        <motion.div
          ref={swap ? undefined : lowerRef}
          aria-hidden={swap || undefined}
          style={{ left: colLeft, bottom: colBottom, scale: colScale }}
          className="absolute w-[44%] max-w-[640px] origin-bottom-left"
        >
          <p className={`bar font-display text-[clamp(1.15rem,1.7vw,1.6rem)] font-800 uppercase leading-[1.3] tracking-[-0.01em] ${swap ? 'border-ink' : ''}`}>
            <span className={`block ${A}`}>{head[0]}</span>
            <span className={`block ${B}`}>{head[1]}</span>
            <span className={`block ${A}`}>{head[2]}</span>
          </p>
          <motion.div style={{ height: statsH, opacity: statsO }} className="overflow-hidden">
            <div className="pt-8">
              <p className={`font-display text-[clamp(1.6rem,2.4vw,2.4rem)] font-800 leading-none ${B}`}>
                <span className={A}>15+</span> client projects delivered
              </p>
              <p className={`mt-3 flex items-center gap-2 text-base ${swap ? 'text-accent' : 'text-ink/70'}`}>
                <MapPin size={16} className={A} /> {profile.location}
              </p>
            </div>
          </motion.div>
          <div className={`mt-6 flex gap-3 ${swap ? 'invisible' : 'pointer-events-auto'}`}>
            <a href="#work" tabIndex={swap ? -1 : undefined} className="btn-primary">See my work <ArrowDownRight size={16} /></a>
            {profile.resume_url && <a href={profile.resume_url} tabIndex={swap ? -1 : undefined} download className="btn-ghost bg-bg/70"><Download size={15} /> Resume</a>}
            <Socials profile={profile} tab={swap ? -1 : undefined} />
          </div>
        </motion.div>
      </>
    )
  }

  return (
    <section id="top" ref={runway} className="relative h-[230vh] lg:h-[260vh]">
      <h1 className="sr-only">{profile.name}, {roles.join(' and ')}</h1>
      {/* hidden copy used to size the one-line name */}
      <span ref={measureRef} aria-hidden className={`${nameCls} pointer-events-none invisible fixed left-0 top-0 text-[100px]`}>{fullName}</span>

      <div className="sticky top-0 h-[100svh] px-3 pb-3 pt-[64px] sm:px-4">
        {/* ---------------- DESKTOP (lg+) ---------------- */}
        <motion.div
          {...intro(0.05, 20)}
          ref={cardRef}
          onMouseMove={onMove}
          onMouseEnter={() => setRadius('170px')}
          onMouseLeave={() => setRadius('0px')}
          className="reveal-host relative hidden h-full overflow-hidden rounded-[22px] border border-line bg-bg lg:block"
        >
          {/* name behind the photo: lime base + white copy under the cursor */}
          <div className="pointer-events-none absolute inset-0 z-0"><Name /></div>
          {cursorOn && <div aria-hidden className="reveal-mask pointer-events-none absolute inset-0 z-0"><Name white /></div>}

          {/* photo in full colour, above the name; the cursor never changes it */}
          <div className="pointer-events-none absolute inset-0 z-10">
            <motion.img
              src={profile.cutout_url}
              alt={`Portrait of ${profile.name}`}
              draggable={false}
              style={{ left: imgLeft, x: '-50%', scale: imgScale }}
              className="absolute bottom-0 h-[82%] w-auto max-w-none origin-bottom"
            />
          </div>

          {/* all hero text: base layer + a colour-swapped copy under the cursor circle (lime <-> white) */}
          <div className="pointer-events-none absolute inset-0 z-20"><HeroText /></div>
          {cursorOn && <div aria-hidden className="reveal-mask pointer-events-none absolute inset-0 z-20"><HeroText swap /></div>}
        </motion.div>

        {/* ---------------- MOBILE / TABLET (< lg) ---------------- */}
        <motion.div {...intro(0.05, 20)} ref={mCardRef} className="relative h-full overflow-hidden rounded-[20px] border border-line bg-bg lg:hidden">
          <motion.span aria-hidden style={{ opacity: nameOpacity, y: nameY, x: '-50%', fontSize: mNameSize || '15vw' }}
            className={`${nameCls} absolute left-1/2 top-9 z-0 text-accent`}>
            {fullName}
          </motion.span>
          <motion.img
            src={profile.cutout_url}
            alt={`Portrait of ${profile.name}`}
            draggable={false}
            style={{ left: mImgLeft, top: mImgTop, x: '-50%', scale: mImgScale }}
            className="absolute z-10 h-[54%] w-auto max-w-none origin-top"
          />

          <Socials profile={profile} className="absolute right-4 top-[42%] z-30 flex-col" />

          {/* bottom column: roles (open up), headline, 15+ (opens up), buttons */}
          <div className="absolute inset-x-5 bottom-5 z-20 sm:inset-x-8">
            <motion.div style={{ maxHeight: mRolesMax, opacity: mRolesO }} className="overflow-hidden">
              <p ref={mRolesRef} className="font-display text-[clamp(1.75rem,8.6vw,3.2rem)] font-900 uppercase leading-[1.02] tracking-[-0.035em]">
                <span className="block text-accent">{roles[0]}</span>
                <span className="block text-ink">&amp; {roles[1]}</span>
              </p>
            </motion.div>
            <p ref={mHeadRef} className="bar mt-3 font-display text-[clamp(1rem,4.6vw,1.5rem)] font-800 uppercase leading-[1.28]">
              <span className="block text-accent">{head[0]}</span>
              <span className="block text-ink">{head[1]}</span>
              <span className="block text-accent">{head[2]}</span>
            </p>
            <motion.div style={{ height: mStatsH, opacity: statsO }} className="overflow-hidden">
              <div className="pt-4">
                <p className="whitespace-nowrap font-display text-[clamp(1.1rem,5.1vw,2.1rem)] font-800 leading-none text-ink"><span className="text-accent">15+</span> client projects delivered</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-ink/70"><MapPin size={15} className="text-accent" /> {profile.location}</p>
              </div>
            </motion.div>
            <div ref={mBtnsRef} className="mt-4 flex gap-3">
              <a href="#work" className="btn-primary flex-1 justify-center whitespace-nowrap px-3 text-[13px]">See my work <ArrowDownRight size={16} /></a>
              {profile.resume_url && <a href={profile.resume_url} download className="btn-ghost flex-1 justify-center whitespace-nowrap px-3 text-[13px]"><Download size={15} /> Resume</a>}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
