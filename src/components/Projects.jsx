import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Github, ExternalLink, FileText } from 'lucide-react'
import { MaskHeading, ClipReveal, FadeUp } from './Motion'
import { categoryOf, onImgError } from '../lib/data'

const toList = (v) => (Array.isArray(v) ? v : String(v || '').split(/[,|]/).map((s) => s.trim()).filter(Boolean))
export const initials = (t) => t.split(' ').map((w) => w[0]).join('').slice(0, 3)

// Small pill that says which section a project belongs to. Sits on top of project images.
export function CategoryTag({ project, className = '' }) {
  // a project's own `label` wins; otherwise the label of its category
  const text = project?.label || categoryOf(project)?.label
  if (!text) return null
  return (
    <span className={`pointer-events-none inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 font-mono text-[10.5px] font-600 uppercase tracking-[0.08em] text-accent ring-1 ring-accent/40 backdrop-blur ${className}`}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />{text}
    </span>
  )
}

export function StackTags({ items = [], className = '', light = false }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[15px] font-500 ${light ? 'text-black/70' : 'text-ink/70'} ${className}`}>
      {items.map((s, i) => (
        <li key={s} className="flex items-center gap-2.5">
          {i > 0 && <span aria-hidden className={`h-1 w-1 rounded-full ${light ? 'bg-black/35' : 'bg-accent'}`} />}
          {s}
        </li>
      ))}
    </ul>
  )
}

function ProjectRow({ project, index }) {
  const reduce = useReducedMotion()
  const flip = index % 2 === 1
  const stack = toList(project.stack)
  // boxes alternate: dark, light, dark, light... so two light boxes never sit together
  const L = index % 2 === 1
  const iconCls = L ? 'icon-btn border-black/20 text-black hover:border-black hover:text-black' : 'icon-btn'

  return (
    <article
      className={`grid items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16 ${
        L
          ? 'my-6 -mx-5 rounded-[28px] bg-light px-5 py-10 text-black sm:-mx-8 sm:px-8 sm:py-14 lg:-mx-10 lg:px-10'
          : 'my-6 -mx-5 rounded-[28px] border border-line bg-graphite px-5 py-10 sm:-mx-8 sm:px-8 sm:py-14 lg:-mx-10 lg:px-10'
      }`}
    >
      <div className={flip ? 'lg:order-2' : ''}>
        <FadeUp>
          <Link to={`/project/${project.id}`} className="group block">
            <h3 className={`h-card text-[clamp(1.8rem,3.3vw,2.9rem)] transition-colors ${L ? 'text-black group-hover:text-black/65' : 'group-hover:text-accent'}`}>{project.title}</h3>
          </Link>
          <p className={`mt-5 max-w-xl text-[17px] leading-relaxed ${L ? 'text-black/75' : 'text-ink/80'}`}>{project.summary || project.built || project.subtitle}</p>
          {stack.length > 0 && <StackTags items={stack.slice(0, 7)} className="mt-5" light={L} />}
          <div className="mt-7 flex flex-wrap items-center gap-2 sm:gap-3">
            <Link to={`/project/${project.id}`} className="btn-primary">View Details <ArrowUpRight size={16} /></Link>
            {project.github_url && <a href={project.github_url} target="_blank" rel="noreferrer" className={iconCls} aria-label="Source on GitHub"><Github size={16} /></a>}
            {project.demo_url && <a href={project.demo_url} target="_blank" rel="noreferrer" className={iconCls} aria-label="Live demo"><ExternalLink size={16} /></a>}
            {project.case_study_url && <a href={project.case_study_url} target="_blank" rel="noreferrer" className={iconCls} aria-label="Case study"><FileText size={16} /></a>}
          </div>
        </FadeUp>
      </div>

      <Link to={`/project/${project.id}`} className={`group block ${flip ? 'lg:order-1' : ''}`} aria-label={`Open ${project.title}`}>
        <ClipReveal className={`relative aspect-[4/3] overflow-hidden rounded-2xl border ${L ? 'border-black/10 bg-light' : 'border-line bg-graphite'}`}>
          {project.image_url ? (
            <motion.img
              src={project.image_url}
              alt={project.title}
              loading="lazy"
              initial={reduce ? false : { scale: 1.25 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.4, ease: [0.2, 0.7, 0.1, 1] }}
              onError={onImgError(project)}
              style={{ objectPosition: project.image_position || 'top' }}
              className="h-full w-full object-cover transition-[filter] duration-500 group-hover:brightness-110"
            />
          ) : (
            <div className="grid h-full w-full place-items-center">
              <span className="font-display text-7xl font-900 text-line">{initials(project.title)}</span>
            </div>
          )}
          <CategoryTag project={project} className="absolute left-4 top-4" />
          <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-accent text-black opacity-0 transition-opacity group-hover:opacity-100">
            <ArrowUpRight size={18} />
          </span>
        </ClipReveal>
      </Link>
    </article>
  )
}

export default function Projects({ projects = [] }) {
  if (!projects.length) return null
  return (
    <section id="work" className="wrap py-16 sm:py-24">
      <MaskHeading text="Projects I've delivered" accent={[2]} />
      <FadeUp>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/70">Production systems, AI agents and full-stack apps. Built end to end, no tutorials harmed.</p>
      </FadeUp>
      <div className="mt-10">
        {projects.map((p, i) => <ProjectRow key={p.id} project={p} index={i} />)}
      </div>
    </section>
  )
}
