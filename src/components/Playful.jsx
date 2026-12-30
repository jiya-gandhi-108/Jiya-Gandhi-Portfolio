import { motion, useReducedMotion } from 'framer-motion'

// The playful pieces shared by the two Instagram guides (/reel/outreach-setup and /posts/ai-applications).
// Stickers live in public/stickers. Sizes below are the real image sizes, so nothing jumps while loading.
const SIZES = {
  'cat-brain': [420, 384], 'cat-grad': [400, 465], 'cat-money': [400, 357], 'cat-ok': [440, 417], 'cat-paper': [400, 371],
  chatgpt: [340, 345], claude: [420, 104], duck: [420, 447], focus: [420, 260], freelancer: [420, 479], frog: [440, 329],
  'jiya-flower': [460, 817], 'jiya-shock': [520, 608], 'jiya-think': [520, 596],
  'mascot-coffee': [440, 284], 'mascot-cool': [420, 272], 'mascot-laptop': [420, 337], propose: [440, 343],
}

// Decorative, so screen readers skip it. Pops in once, wiggles on hover.
export function Sticker({ name, rot = 0, className = '', eager = false }) {
  const reduce = useReducedMotion()
  const [w, h] = SIZES[name]
  return (
    <motion.img src={`/stickers/${name}.webp`} alt="" aria-hidden width={w} height={h} loading={eager ? 'eager' : 'lazy'} draggable={false}
      className={`h-auto select-none drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)] ${className}`}
      style={{ rotate: rot }}
      initial={reduce ? false : { opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 260, damping: 15 }}
      whileHover={reduce ? undefined : { rotate: [rot, rot - 6, rot + 6, rot], transition: { duration: 0.45 } }} />
  )
}

// Sticker plus a short handwritten line under it.
export const Sticky = ({ name, rot, caption, className = '' }) => (
  <div aria-hidden className={`text-center ${className}`}>
    <Sticker name={name} rot={rot} className="mx-auto w-full" />
    {caption && <p className="mt-3 text-balance font-hand text-2xl font-700 leading-none text-ink/85">{caption}</p>}
  </div>
)

export const Serif = ({ children }) => <em className="font-serif text-[1.14em] font-400 italic tracking-[-0.02em] text-accent">{children}</em>
export const Mark = ({ children }) => <mark className="rounded-md bg-accent box-decoration-clone px-1.5 py-0.5 font-600 text-black">{children}</mark>

// Hand-drawn lime line under a heading.
export const Squiggle = ({ className = '' }) => (
  <svg aria-hidden viewBox="0 0 220 14" fill="none" className={`h-3.5 w-44 text-accent ${className}`}>
    <path d="M3 9c14-9 24-9 36 0s24 9 36 0 24-9 36 0 24 9 36 0 24-9 36 0 22 7 34-1" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
  </svg>
)

// Lime sticky note, taped on.
export const Note = ({ title, children, className = '' }) => (
  <div className={`relative -rotate-1 rounded-[4px] bg-accent p-6 pt-8 text-black shadow-[0_16px_30px_rgba(0,0,0,0.5)] sm:p-7 sm:pt-9 ${className}`}>
    <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-ink/80" />
    <p className="font-hand text-3xl font-700 leading-none">{title}</p>
    <div className="mt-3 space-y-3 font-500 leading-relaxed">{children}</div>
  </div>
)

export function Bubble({ from = 'them', children }) {
  const me = from === 'me'
  return (
    <p className={`w-fit max-w-[88%] px-4 py-3 text-[15px] leading-snug sm:text-base ${me
      ? 'ml-auto rounded-2xl rounded-br-sm bg-accent font-500 text-black'
      : 'rounded-2xl rounded-bl-sm border border-line bg-bg text-ink'}`}>{children}</p>
  )
}

export const playTitle = 'font-play font-800 leading-[0.98] tracking-[-0.045em] text-ink'
