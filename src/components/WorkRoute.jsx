import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { onImgError } from '../lib/data'

// "Projects woven build by build": one lime route across a dark map, a stop for each kind of work,
// and polaroids of real projects pinned along the way. Stops link to My Coding World,
// polaroids open the project.
// [label, desktop x%, y%, section anchor, polaroid project id | null, polaroid [x%, y%, rotation]]
const STOPS = [
  ['AI Automation', 8, 33, '#archive', '1e75e24a-a587-46d2-84dc-1a1d47b9254d', [3, 7, -5]],
  ['n8n Workflows', 20, 24, '#archive'],
  ['Voice Agents', 31, 13, '#archive', 'a67bb871-153d-4c0d-93cf-356193233e83', [34, 5, 4]],
  ['Python', 41, 33, '#skills'],
  ['FastAPI', 50, 22, '#skills'],
  ['Computer Vision', 54, 42, '#skills'],
  ['Conversational AI', 64, 30, '#archive', 'resolveai', [52, 47, -3]],
  ['Chatbots', 74, 13, '#archive', 'whatsapp-ai-chatbot', [77, 4, 5]],
  ['Websites', 89, 30, '#archive'],
  ['E-commerce', 78, 58, '#archive', '88a77dcb-2bfe-4d10-8d78-5caca3e120d5', [86, 44, -4]],
  ['Admin Dashboards', 91, 86, '#archive', 'gd-admin-dashboard', [64, 66, 3]],
]
const LEFT_LABEL = new Set(['Voice Agents'])

function pathThrough(P, W) {
  const all = [[-30, P[0][1] - 40], ...P, [W + 30, P[P.length - 1][1] - 10]]
  let d = `M${all[0][0]} ${all[0][1]}`
  for (let i = 0; i < all.length - 1; i++) {
    const p0 = all[Math.max(0, i - 1)], p1 = all[i], p2 = all[i + 1], p3 = all[Math.min(all.length - 1, i + 2)]
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`
  }
  return d
}

export default function WorkRoute({ projects = [] }) {
  const secRef = useRef(null)
  const stRef = useRef(null)
  const pathRef = useRef(null)
  const [g, setG] = useState({ W: 0, H: 0, d: '', small: false, k: 1 })
  const [on, setOn] = useState(false)
  const byId = Object.fromEntries(projects.map((p) => [String(p.id), p]))

  useLayoutEffect(() => {
    const build = () => {
      const sec = secRef.current, st = stRef.current
      if (!sec || !st) return
      // small screens: lay the whole map out at 1440x900 and scale it down, so nothing collides
      const small = sec.clientWidth <= 760
      const k = small ? sec.clientWidth / 1440 : 1
      const W = small ? 1440 : st.clientWidth, H = small ? 900 : st.clientHeight
      if (!W) return
      const P = STOPS.map((s) => [(s[1] / 100) * W, (s[2] / 100) * H])
      setG({ W, H, d: pathThrough(P, W), small, k })
    }
    build()
    const ro = new ResizeObserver(build)
    if (secRef.current) ro.observe(secRef.current)
    return () => ro.disconnect()
  }, [])

  // draw the route in when the section scrolls into view
  useLayoutEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.3 })
    if (secRef.current) io.observe(secRef.current)
    return () => io.disconnect()
  }, [])
  const len = pathRef.current?.getTotalLength?.() || 4000

  return (
    <section
      ref={secRef}
      id="what-i-do"
      aria-label="Projects woven build by build"
      className={`wr relative overflow-hidden ${on ? 'is-on' : ''} ${g.small ? 'is-small' : 'h-[100svh] max-h-[980px] min-h-[640px]'}`}
      style={g.small ? { height: 900 * g.k } : undefined}
    >
      <div ref={stRef} className="wr-st relative h-full overflow-hidden" style={g.small ? { width: 1440, height: 900, transform: `scale(${g.k})`, transformOrigin: '0 0' } : undefined}>
        <svg className="pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-visible" viewBox={`0 0 ${g.W || 1} ${g.H || 1}`} aria-hidden>
          <path ref={pathRef} d={g.d} className="wr-p" style={{ strokeDasharray: len, strokeDashoffset: on ? 0 : len }} />
        </svg>

        {g.W > 0 && STOPS.map((s, i) => {
          const proj = s[4] ? byId[s[4]] : null
          const left = (s[1] / 100) * g.W, top = (s[2] / 100) * g.H
          const leftLabel = left > g.W * 0.7 || LEFT_LABEL.has(s[0])
          return (
            <div key={s[0]}>
              <a href={s[3]} className={`wr-stop ${leftLabel ? 'l' : ''}`} style={{ left, top, transitionDelay: `${0.25 + i * 0.12}s` }}>
                <b>{s[0]}</b>
              </a>
              {proj && (
                <Link to={`/project/${proj.id}`} className="wr-pol" style={{ left: `${s[5][0]}%`, top: `${s[5][1]}%`, '--r': `${s[5][2]}deg`, transitionDelay: `${0.4 + i * 0.12}s` }}>
                  <img src={proj.image_url} onError={onImgError(proj)} alt={proj.title} loading="lazy" style={{ objectPosition: proj.image_position || 'top' }} />
                  <span>{proj.title.split(':')[0]}</span>
                </Link>
              )}
            </div>
          )
        })}

        <div className="wr-h wrap">
          <h2>Projects <em>woven</em> build by build.</h2>
          <p className="wr-k">What I build · What I&apos;m building next</p>
          <p className="wr-s">AI automation, Python, computer vision, voice agents, websites and admin dashboards. One long route, stitched together project by project.</p>
        </div>
      </div>
    </section>
  )
}
