import { Link } from 'react-router-dom'
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { FadeUp, MaskHeading } from './Motion'
import { CategoryTag, initials } from './Projects'
import { categories, onImgError } from '../lib/data'

// One section per kind of work (AI & automation, dashboards, websites). Each lists every project
// whose `category` matches and that isn't already in "Projects I've delivered", in `category_order`. The first one gets the wide card.
function WorkCard({ project, big = false }) {
  return (
    <article className={`card group relative flex flex-col overflow-hidden transition-colors hover:border-accent/60 ${big ? 'lg:col-span-2' : ''}`}>
      <Link to={`/project/${project.id}`} className="relative block overflow-hidden bg-bg" aria-label={`Open ${project.title}`}>
        <div className={big ? 'aspect-[16/9]' : 'aspect-[16/10]'}>
          {project.image_url ? (
            <img src={project.image_url} onError={onImgError(project)} alt={project.title} loading="lazy" style={{ objectPosition: project.image_position || 'top' }}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
          ) : (
            <div className="grid h-full place-items-center"><span className="font-display text-6xl font-900 text-line">{initials(project.title)}</span></div>
          )}
        </div>
        <CategoryTag project={project} className="absolute left-3 top-3" />
        {project.status === 'Live' && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-1 font-mono text-[10px] font-600 uppercase tracking-[0.08em] text-ink backdrop-blur">
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" /> Live
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <Link to={`/project/${project.id}`}>
          <h3 className={`h-card transition-colors group-hover:text-accent ${big ? 'text-[clamp(1.5rem,2.4vw,2.1rem)]' : 'text-[1.35rem]'}`}>{project.title}</h3>
        </Link>
        <p className="line-clamp-2 mt-3 text-[15px] leading-relaxed text-ink/70">{project.summary || project.subtitle}</p>
        <div className="mt-auto flex items-center gap-2 pt-5">
          <Link to={`/project/${project.id}`} className="inline-flex items-center gap-1.5 font-display text-[13px] font-700 uppercase tracking-[0.04em] text-accent">
            Details <ArrowUpRight size={15} />
          </Link>
          <span className="flex-1" />
          {project.github_url && <a href={project.github_url} target="_blank" rel="noreferrer" className="icon-btn h-9 w-9" aria-label="Source on GitHub"><Github size={15} /></a>}
          {project.demo_url && <a href={project.demo_url} target="_blank" rel="noreferrer" className="icon-btn h-9 w-9" aria-label="Live site"><ExternalLink size={15} /></a>}
        </div>
      </div>
    </article>
  )
}

export default function CategorySections({ projects = [] }) {
  return (
    <div id="categories">
      {categories.map((c, i) => {
        const list = projects
          .filter((p) => p.category === c.id && !p.featured) // featured ones already have their own section
          .sort((a, b) => (a.category_order ?? 99) - (b.category_order ?? 99))
        if (!list.length) return null
        return (
          <section key={c.id} id={c.id} className="wrap border-t border-line py-16 sm:py-20">
            <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-12">
              <p className="font-display text-[clamp(4rem,9vw,8rem)] font-900 leading-[0.8] tracking-[-0.05em] text-accent">{String(i + 1).padStart(2, '0')}</p>
              <div>
                <MaskHeading text={c.title} className="font-display text-[clamp(2rem,4.6vw,4rem)] font-800 uppercase leading-[0.92] tracking-[-0.035em] text-ink" />
                <FadeUp><p className="mt-3 max-w-xl text-[17px] text-ink/65">{c.blurb} <span className="text-ink/40">{list.length} projects.</span></p></FadeUp>
              </div>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p, k) => <WorkCard key={p.id} project={p} big={k === 0} />)}
            </div>
          </section>
        )
      })}
    </div>
  )
}
