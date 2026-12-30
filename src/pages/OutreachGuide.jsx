import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import { FadeUp, MaskHeading } from '../components/Motion'
import { profile } from '../lib/data'
import prompt from '../data/outreach-prompt.txt?raw'

// The page people get by DM after commenting "AI" on the outreach reel: /reel/outreach-setup
// Edit the prompt itself in src/data/outreach-prompt.txt.
const TEXT = prompt.trim()
const PREVIEW = TEXT.split('\n\n').slice(0, 2) // opening paragraphs only, so the box never grows with the prompt
const MEETING = 'https://cal.com/jiya-gandhi-onxzsn/15min'
const INSTAGRAM = 'https://www.instagram.com/jiya.codes'

// Instagram's in-app browser can block the clipboard API, so fall back to the older copy command.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch { /* try the fallback */ }
  const el = document.createElement('textarea')
  el.value = text
  el.readOnly = true
  el.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'
  document.body.appendChild(el)
  el.focus({ preventScroll: true })
  el.setSelectionRange(0, text.length)
  let ok = false
  try { ok = document.execCommand('copy') } catch { /* reported below */ }
  el.remove()
  return ok
}

function CopyButton({ onResult, className = '' }) {
  const [done, setDone] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    const ok = await copyText(TEXT)
    onResult(ok)
    setDone(ok)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setDone(false), 2500)
  }
  return (
    <button type="button" onClick={copy} className={`btn-primary justify-center ${className}`}>
      {done ? <Check size={17} strokeWidth={2.5} /> : <Copy size={17} strokeWidth={2.5} />}
      <span aria-live="polite">{done ? 'Copied' : 'Copy prompt'}</span>
    </button>
  )
}

// Short silent loop from the reel, so people can see they landed on the right page.
function ReelPreview() {
  const reduce = useReducedMotion()
  return (
    <video src="/videos/outreach-reel.mp4" poster="/videos/outreach-reel.jpg" autoPlay={!reduce} controls={!!reduce} muted loop playsInline preload="metadata"
      aria-label="Silent preview of the reel: Jiya talking about how AI does her client outreach"
      className="aspect-[9/16] w-full rounded-xl border border-ink/20 bg-graphite object-cover shadow-[0_24px_60px_rgba(0,0,0,0.6)] sm:rounded-2xl" />
  )
}

const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" className="font-600 text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent">{children}</a>
)
const B = ({ children }) => <strong className="font-600 text-ink">{children}</strong>

const details = [
  ['Name and Gmail', 'The Gmail account you connected.'],
  ['What you offer', '“Websites and AI chatbots for small businesses” beats “digital services”.'],
  ['Who you want', 'Industries plus places. “Dental clinics in Delhi and Dubai”.'],
  ['True facts', 'Your experience and two or three real projects. Claude can only use what you write here.'],
  ['Portfolio', 'Your site, Behance, GitHub or a Drive folder.'],
  ['Meeting link', 'A free Cal.com or Calendly link works.'],
  ['Tracker', 'The link to the blank sheet from step 2.'],
  ['Emails per day', 'Leave it at 3 for the first run.'],
  ['Time zone', 'So it knows what “today” is for you.'],
]

const steps = [
  {
    title: 'Connect Gmail and Google Sheets',
    body: (
      <>
        <p>Open <A href="https://claude.ai/plugins">Plugins in Claude</A>, search for <B>Gmail</B>, connect it and sign in to Google. Do the same for <B>Google Sheets</B>. They are two separate connections.</p>
        <p>Some accounts still show this page as Customize, then Connectors.</p>
      </>
    ),
  },
  {
    title: 'Make a blank Google Sheet',
    body: <p>Open <A href="https://sheets.new">sheets.new</A>, name it “Client outreach” and copy its link. Leave it empty. Claude adds the columns on the first run and keeps every lead, reply and follow-up in it.</p>,
  },
  {
    title: 'Copy the prompt and fill in your details',
    body: (
      <>
        <p>Paste it into your notes app first. Near the top there is a part called <B>MY DETAILS</B>. Replace everything in [square brackets] with your own info and leave the rest as it is.</p>
        <dl className="mt-5 divide-y divide-line border-y border-line">
          {details.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-5">
              <dt className="font-600 text-ink">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </>
    ),
  },
  {
    title: 'Create the scheduled task',
    body: (
      <>
        <p>Open <A href="https://claude.ai/scheduled-task">Scheduled in Claude</A>, then choose <B>New task</B> and <B>Set up manually</B>. A laptop is easiest for this one.</p>
        <ul className="mt-4 space-y-2">
          {[
            ['Name', 'Daily client outreach'],
            ['Prompt', 'your filled-in prompt'],
            ['Frequency', 'weekdays, an hour or two before you start work'],
          ].map(([k, v]) => (
            <li key={k} className="flex gap-3"><span aria-hidden className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-accent" /><span><B>{k}:</B> {v}</span></li>
          ))}
        </ul>
        <p className="mt-4">Save it. It runs in the cloud, so your laptop can be closed.</p>
      </>
    ),
  },
  {
    title: 'Run it once while you watch',
    body: (
      <>
        <p>Open the task and press <B>Run</B>. You should get three emails, with nothing sent yet. Read them like the client would. If they sound off, make “What I offer” and “True facts” more specific and run it again.</p>
        <p>Happy with them? Edit the task and raise <B>Emails per day</B> to 10. Go up slowly from there, because a sudden jump in cold emails can land you in spam.</p>
      </>
    ),
  },
  {
    title: 'Reply “send all” each morning',
    body: (
      <>
        <p>Open the day’s run, read the batch, then answer in that chat. These all work:</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {['send all', 'send all except 4', 'make 2 shorter', 'write a follow-up for Priya'].map((t) => (
            <li key={t} className="rounded-full border border-line bg-graphite px-4 py-2 font-mono text-[13px] text-ink">{t}</li>
          ))}
        </ul>
        <p className="mt-4">On Fridays the same chat also gives you a weekly report.</p>
      </>
    ),
  },
]

const fixes = [
  ['It can’t find Gmail or the sheet', 'Reconnect that connector in Plugins, then run the task again. Also check that the sheet belongs to the same Google account.'],
  ['The run is waiting for approval', 'The task is asking before it uses a tool. Open the run and allow it, or change Permissions when you edit the task.'],
  ['I want a hard lock on sending', 'The prompt already tells Claude to wait for you. For a second lock, open Gmail in Plugins, go to Permissions and set the send tool to “Always ask”.'],
  ['It stopped before finishing the batch', 'Research uses up your Claude limits. Lower the daily number, since five good emails beat twenty lazy ones.'],
  ['Can I email anyone I like?', 'Cold email rules differ by country. The prompt sticks to published business addresses and gives people a way to say no, but check the rules where your clients are.'],
]

export default function OutreachGuide() {
  const [failed, setFailed] = useState(false)
  const manual = useRef(null)
  const onResult = (ok) => setFailed(!ok)

  useEffect(() => {
    const old = document.title
    document.title = 'The prompt that finds my clients | Jiya Gandhi'
    window.scrollTo({ top: 0, behavior: 'instant' })
    return () => { document.title = old }
  }, [])
  useEffect(() => {
    if (!failed || !manual.current) return
    manual.current.scrollIntoView({ block: 'center' })
    manual.current.focus({ preventScroll: true })
    manual.current.select()
  }, [failed])

  return (
    <>
      <Nav profile={profile} />
      <main className="wrap max-w-5xl pb-10 pt-24 sm:pt-36">
        {/* heading left, reel preview top right (phones too) */}
        <div className="grid grid-cols-[minmax(0,1fr)_7.5rem] gap-x-4 gap-y-7 sm:grid-cols-[minmax(0,1fr)_13rem] sm:gap-x-10 lg:grid-cols-[minmax(0,1fr)_15.5rem] lg:gap-x-14">
          <MaskHeading as="h1" text="The prompt that finds my clients" accent={[4, 5]}
            className="self-center font-display text-[clamp(2.3rem,8.2vw,6rem)] font-900 uppercase leading-[0.92] tracking-[-0.04em] text-ink sm:self-end" />
          <div className="sm:row-span-2"><ReelPreview /></div>
          <p className="col-span-2 max-w-xl text-lg leading-relaxed text-ink/80 sm:col-span-1">
            One Claude scheduled task finds businesses, writes each one a personal email and tracks who replied. You read the batch and say “send all”. Here’s the full setup.
          </p>
        </div>

        {/* the prompt: fixed preview, full text only on copy */}
        <section id="prompt" aria-label="The prompt" className="mt-10 overflow-hidden rounded-2xl border border-accent/60 bg-graphite">
          <div className="flex items-center justify-between gap-4 border-b border-line py-3 pl-5 pr-3 sm:py-4 sm:pl-7 sm:pr-5">
            <h2 className="font-display text-lg font-700 leading-tight text-ink sm:text-xl">The prompt</h2>
            <CopyButton onResult={onResult} className="shrink-0" />
          </div>
          <div className="space-y-4 p-5 font-mono text-[15px] leading-relaxed text-ink sm:p-7 sm:text-base">
            <p>{PREVIEW[0]}</p>
            <p>{PREVIEW[1]} <span className="text-muted">[…]</span></p>
            <p className="font-sans text-sm text-ink/65">This is just the start. The button copies the full prompt.</p>
          </div>
          {failed && (
            <div className="border-t border-line p-5 sm:px-7">
              <label htmlFor="manual" className="text-sm text-ink/80">Your browser blocked copying. Press and hold in the box, then choose Select all and Copy.</label>
              <textarea id="manual" ref={manual} readOnly value={TEXT} className="mt-3 h-32 w-full resize-none rounded-lg border border-line bg-bg p-3 font-mono text-base text-ink" />
            </div>
          )}
        </section>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base text-ink/75"><B>You need:</B> a paid Claude plan, a Gmail account and a meeting link.</p>
          <a href="#setup" className="inline-flex items-center gap-2 font-display text-base font-700 uppercase text-ink transition-colors hover:text-accent">Set it up <ArrowDown size={18} strokeWidth={2.5} className="text-accent" /></a>
        </div>

        <section id="setup" className="mt-24 sm:mt-32">
          <MaskHeading text="Set it up" accent={[2]} />
          <ol className="mt-10">
            {steps.map((s, i) => (
              <li key={s.title} className="grid gap-4 border-t border-line py-9 md:grid-cols-[6rem_1fr] md:gap-8 md:py-11">
                <span aria-hidden className="font-display text-5xl font-900 leading-none tracking-[-0.04em] text-accent md:text-6xl">{i + 1}</span>
                <div className="min-w-0">
                  <h3 className="h-card text-2xl sm:text-3xl">{s.title}</h3>
                  <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed text-ink/75 sm:text-[17px]">{s.body}</div>
                  {i === 2 && <CopyButton onResult={onResult} className="mt-6" />}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 sm:mt-24">
          <h2 className="h-card text-3xl sm:text-5xl">If something’s off</h2>
          <div className="mt-8 border-t border-line">
            {fixes.map(([q, a]) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-lg font-700 text-ink transition-colors hover:text-accent sm:text-xl [&::-webkit-details-marker]:hidden">
                  {q}<span aria-hidden className="text-2xl leading-none text-accent transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-6 text-base leading-relaxed text-ink/75">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <FadeUp className="mt-20 rounded-2xl bg-accent p-7 text-black sm:p-11">
          <h2 className="font-display text-3xl font-900 uppercase leading-[0.95] tracking-[-0.03em] sm:text-5xl">Want one built for your business?</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-black/80 sm:text-lg">I build AI agents and automations like this for clients. Tell me what eats your time and we’ll see if it can run itself.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={MEETING} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 font-display text-sm font-700 uppercase tracking-[0.04em] text-ink transition-transform hover:-translate-y-0.5">Book a 15-minute call <ArrowUpRight size={17} /></a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="font-display text-base font-700 underline decoration-2 underline-offset-4">@jiya.codes</a>
          </div>
        </FadeUp>
      </main>
      <Footer profile={profile} />
    </>
  )
}
