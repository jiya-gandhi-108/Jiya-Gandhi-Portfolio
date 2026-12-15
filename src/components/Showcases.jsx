import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ExternalLink, Github, Plus, Minus } from 'lucide-react'
import { FadeUp, MaskHeading } from './Motion'
import Carousel from './Carousel'
import { CategoryTag, StackTags, initials } from './Projects'
import { onImgError } from '../lib/data'

const toList = (v) => (Array.isArray(v) ? v : String(v || '').split(/[,|]/).map((s) => s.trim()).filter(Boolean))

function Links({ p, small = false }) {
  const size = small ? 'h-9 w-9' : ''
  return (
    <>
      <Link to={`/project/${p.id}`} className="btn-primary">View details <ArrowUpRight size={16} /></Link>
      {p.github_url && <a href={p.github_url} target="_blank" rel="noreferrer" className={`icon-btn ${size}`} aria-label="Source on GitHub"><Github size={16} /></a>}
      {p.demo_url && <a href={p.demo_url} target="_blank" rel="noreferrer" className={`icon-btn ${size}`} aria-label="Live site"><ExternalLink size={16} /></a>}
    </>
  )
}

function Img({ p, className = '' }) {
  if (!p.image_url) return <div className={`grid place-items-center ${className}`}><span className="font-display text-6xl font-900 text-line">{initials(p.title)}</span></div>
  return <img src={p.image_url} onError={onImgError(p)} alt={p.title} loading="lazy" style={{ objectPosition: p.image_position || 'top' }} className={`object-cover ${className}`} />
}

// ---------------- AI chatbots: a full-width project card per slide ----------------
export function ChatbotsSection({ projects = [] }) {
  if (!projects.length) return null
  return (
    <section id="chatbots" className="wrap max-w-[1440px] py-16 sm:py-24">
      <MaskHeading text="AI chatbots" accent={[1]} />
      <FadeUp><p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/70">Bots that answer from a business&apos;s own content and turn chats into leads.</p></FadeUp>
      <div className="mt-10">
        <Carousel label="AI chatbots" mobileTop="calc((100vw - 40px) * 0.375)" items={projects} render={(p) => (
          <article className="card grid overflow-hidden lg:grid-cols-[1.5fr_1fr]">
            <Link to={`/project/${p.id}`} className="relative block bg-bg" aria-label={`Open ${p.title}`}>
              <Img p={p} className="aspect-[4/3] h-full w-full" />
              <CategoryTag project={p} className="absolute left-4 top-4" />
            </Link>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <h3 className="h-card text-[clamp(1.7rem,3vw,2.6rem)]">{p.title}</h3>
              <p className="mt-4 text-[16.5px] leading-relaxed text-ink/75">{p.summary}</p>
              {toList(p.stack).length > 0 && <StackTags items={toList(p.stack).slice(0, 6)} className="mt-5" />}
              <div className="mt-7 flex flex-wrap items-center gap-3"><Links p={p} /></div>
            </div>
          </article>
        )} />
      </div>
    </section>
  )
}

// ---------------- UI/UX explorations: a 16:9 video per slide, short copy below ----------------
function Video({ p }) {
  const ref = useRef(null)
  // only play while on screen
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0.3 })
    io.observe(v)
    return () => io.disconnect()
  }, [p.id])
  return (
    <video
      ref={ref}
      src={p.video_url}
      poster={p.poster_url}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={`Screen recording of ${p.title}`}
      className="aspect-video w-full bg-black object-contain"
    />
  )
}

export function ExplorationsSection({ projects = [] }) {
  if (!projects.length) return null
  return (
    <section id="explorations" className="wrap py-16 sm:py-24">
      <MaskHeading text="UI/UX explorations" accent={[1]} />
      <FadeUp><p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/70">Interaction-heavy sites, recorded live.</p></FadeUp>
      <div className="mt-10">
        <Carousel label="UI/UX explorations" outside arrowTop="min(22vw, 300px)" mobileTop="calc((100vw - 40px) * 0.28)" items={projects} render={(p) => (
          <article>
            <div className="relative overflow-hidden rounded-2xl border border-line">
              <Video p={p} />
              <CategoryTag project={p} className="absolute left-4 top-4" />
            </div>
            <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <h3 className="h-card text-[clamp(1.4rem,2.4vw,2rem)]">{p.title}</h3>
                <p className="mt-1.5 text-[15.5px] font-600 text-ink/85">{p.subtitle}</p>
                {p.blurb && <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-ink/65">{p.blurb}</p>}
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3"><Links p={p} small /></div>
            </div>
          </article>
        )} />
      </div>
    </section>
  )
}

// ---------------- All projects: 3 to start, "Show all projects" for the rest ----------------
function GridCard({ p }) {
  return (
    <article className="card group flex flex-col overflow-hidden transition-colors hover:border-accent/60">
      <Link to={`/project/${p.id}`} className="relative block overflow-hidden bg-bg" aria-label={`Open ${p.title}`}>
        <Img p={p} className="aspect-[16/10] w-full transition-transform duration-700 group-hover:scale-[1.04]" />
        <CategoryTag project={p} className="absolute left-3 top-3" />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <Link to={`/project/${p.id}`}><h3 className="h-card text-[1.3rem] transition-colors group-hover:text-accent">{p.title}</h3></Link>
        <p className="line-clamp-2 mt-3 text-[15px] leading-relaxed text-ink/70">{p.summary || p.subtitle}</p>
        <div className="mt-auto flex items-center gap-2 pt-5">
          <Link to={`/project/${p.id}`} className="inline-flex items-center gap-1.5 font-display text-[13px] font-700 uppercase tracking-[0.04em] text-accent">Details <ArrowUpRight size={15} /></Link>
          <span className="flex-1" />
          {p.github_url && <a href={p.github_url} target="_blank" rel="noreferrer" className="icon-btn h-9 w-9" aria-label="Source on GitHub"><Github size={15} /></a>}
          {p.demo_url && <a href={p.demo_url} target="_blank" rel="noreferrer" className="icon-btn h-9 w-9" aria-label="Live site"><ExternalLink size={15} /></a>}
        </div>
      </div>
    </article>
  )
}

export function AllProjectsSection({ projects = [] }) {
  const [open, setOpen] = useState(false)
  const top = useRef(null)
  if (!projects.length) return null
  const shown = open ? projects : projects.slice(0, 3)
  const toggle = () => {
    if (open) top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setOpen(!open)
  }
  return (
    <section id="all-projects" ref={top} className="wrap py-16 sm:py-24">
      <MaskHeading text="All projects" accent={[1]} />
      <FadeUp><p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/70">{projects.length} builds across AI, chatbots, websites and dashboards.</p></FadeUp>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => <GridCard key={p.id} p={p} />)}
      </div>
      {projects.length > 3 && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={toggle} aria-expanded={open} className="btn-ghost">
            {open ? <><Minus size={16} /> Show fewer projects</> : <><Plus size={16} /> Show all projects ({projects.length})</>}
          </button>
        </div>
      )}
    </section>
  )
}
