import { useEffect } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import CopyButton from '../components/CopyButton'
import { FadeUp, MaskHeading } from '../components/Motion'
import { profile } from '../lib/data'
import starter from '../data/rag-starter.txt?raw'

// The page people get by DM after commenting "AI GUIDE" on the carousel: /posts/ai-applications
// The starter code lives in src/data/rag-starter.txt.
const CODE = starter.trim()
const MEETING = 'https://cal.com/jiya-gandhi-onxzsn/15min'
const INSTAGRAM = 'https://www.instagram.com/jiya.codes'

const contents = [
  ['big-picture', 'The big picture'],
  ['rag', 'RAG architecture'],
  ['chunking', 'Chunking and embeddings'],
  ['retrieval', 'Retrieval optimisation'],
  ['evaluation', 'Evaluation'],
  ['real-world', 'Real-world implementation'],
  ['setup', 'Build one yourself'],
  ['words', 'Every term, explained'],
]

const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" className="font-600 text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent">{children}</a>
)
const B = ({ children }) => <strong className="font-600 text-ink">{children}</strong>
const Code = ({ children }) => <code className="rounded bg-ink/10 px-1.5 py-0.5 font-mono text-[0.88em] text-ink">{children}</code>
const H3 = ({ children }) => <h3 className="!mt-12 font-display text-xl font-700 leading-tight tracking-[-0.01em] text-ink sm:text-2xl">{children}</h3>

function Section({ id, n, title, line, children }) {
  return (
    <section id={id} className="grid gap-5 border-t border-line py-14 md:grid-cols-[6rem_minmax(0,1fr)] md:gap-8 md:py-20">
      <span aria-hidden className="font-display text-5xl font-900 leading-none tracking-[-0.04em] text-accent md:text-6xl">{n}</span>
      <div className="min-w-0">
        <h2 className="h-card text-[2rem] sm:text-5xl">{title}</h2>
        <p className="mt-5 max-w-2xl font-display text-xl font-600 leading-snug text-ink sm:text-2xl">{line}</p>
        <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-ink/75 sm:text-[17px]">{children}</div>
      </div>
    </section>
  )
}

function Flow({ label, steps }) {
  return (
    <figure className="!my-8">
      <figcaption className="font-600 text-ink">{label}</figcaption>
      <ol className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-stretch">
        {steps.map(([name, note], i) => (
          <li key={name} className="flex flex-col gap-2 sm:min-w-0 sm:flex-1 sm:flex-row sm:items-center">
            {i > 0 && <><ArrowDown aria-hidden size={16} className="ml-5 shrink-0 text-accent sm:hidden" /><ArrowRight aria-hidden size={16} className="hidden shrink-0 text-accent sm:block" /></>}
            <div className="h-full w-full min-w-0 rounded-xl border border-line bg-graphite px-4 py-3 sm:px-3.5">
              <p className="font-display text-[15px] font-700 leading-tight text-ink">{name}</p>
              <p className="mt-1 text-sm leading-snug text-ink/65">{note}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  )
}

const Bullets = ({ items }) => (
  <ul className="space-y-3">
    {items.map((t, i) => (
      <li key={i} className="flex gap-3"><span aria-hidden className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-accent" /><span>{t}</span></li>
    ))}
  </ul>
)

const Rows = ({ items }) => (
  <dl className="divide-y divide-line border-y border-line">
    {items.map(([k, v]) => (
      <div key={k} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
        <dt className="font-600 text-ink">{k}</dt>
        <dd>{v}</dd>
      </div>
    ))}
  </dl>
)

const StartWith = ({ children }) => (
  <div className="!mt-10 rounded-2xl border border-accent/60 bg-graphite p-5 sm:p-6">
    <p className="font-display text-lg font-700 text-accent">Start with this</p>
    <div className="mt-2 space-y-3 text-ink/85">{children}</div>
  </div>
)

const Terminal = ({ label, text }) => (
  <div className="overflow-hidden rounded-xl border border-line bg-graphite">
    <div className="flex items-center justify-between gap-3 border-b border-line py-2 pl-4 pr-2">
      <p className="text-sm text-ink/65">{label}</p>
      <CopyButton small text={text} />
    </div>
    <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-ink sm:text-sm">{text}</pre>
  </div>
)

const setup = [
  {
    title: 'Install Python and the two libraries',
    body: (
      <>
        <p>You need <A href="https://www.python.org/downloads/">Python 3.11 or newer</A>. Make a new folder, open a terminal inside it and run this. On Mac or Linux, use <Code>pip3</Code> and <Code>python3</Code> if the short versions don’t work.</p>
        <Terminal label="Terminal" text="pip install chromadb google-genai" />
        <p><B>Chroma</B> stores your chunks and searches them. <B>google-genai</B> talks to Gemini, which writes the answer.</p>
      </>
    ),
  },
  {
    title: 'Get an API key',
    body: (
      <>
        <p>Create one in <A href="https://aistudio.google.com/apikey">Google AI Studio</A>. There is a free tier, so you can learn without paying. Then save the key in your terminal:</p>
        <Terminal label="Mac or Linux" text={'export GEMINI_API_KEY="your-key-here"'} />
        <Terminal label="Windows PowerShell" text={'$env:GEMINI_API_KEY="your-key-here"'} />
        <p>This lasts until you close the terminal. Treat the key like a password and never put it in your code or on GitHub. On the free tier Google can use what you send to improve its products, so <B>don’t use private or client files</B> while testing.</p>
      </>
    ),
  },
  {
    title: 'Add your files',
    body: <p>Make a folder called <Code>docs</Code> and put a few <Code>.txt</Code> or <Code>.md</Code> files in it. Good first choices are your own notes, a FAQ or a policy page. Headings and short paragraphs help a lot.</p>,
  },
  {
    title: 'Copy the code',
    body: <p>Save this as <Code>rag.py</Code>, next to the <Code>docs</Code> folder. It’s the whole app: chunking, embeddings, search, answers and a small test.</p>,
    code: true,
  },
  {
    title: 'Run it',
    body: (
      <>
        <p>First, read your files. The first run also downloads a small embedding model, so give it a minute.</p>
        <Terminal label="Read your files" text="python rag.py add" />
        <p>Then ask something your files can answer, and something they can’t. The second one should say it doesn’t know.</p>
        <Terminal label="Ask a question" text={'python rag.py ask "How long do refunds take?"'} />
        <p>Changed a file? Run <Code>add</Code> again.</p>
      </>
    ),
  },
  {
    title: 'Test it, then improve it',
    body: (
      <>
        <p>Replace the two sample questions in <Code>TESTS</Code> with ten of your own, then run:</p>
        <Terminal label="Check the search" text="python rag.py test" />
        <p>Now change <B>one thing</B>, such as <Code>CHUNK_SIZE</Code> or <Code>TOP_K</Code>, run <Code>add</Code> and <Code>test</Code> again and see if the score moves. That loop is most of AI engineering.</p>
      </>
    ),
  },
]

const problems = [
  ['The answer is wrong, and the right chunk wasn’t found', 'This is a search problem. Look at chunk size first, then add keyword search or a reranker. A bigger model won’t fix it.'],
  ['The right chunk was found, but the answer is still wrong', 'This is a writing problem. Make the instructions clearer, send fewer chunks, or try a stronger model.'],
  ['It makes things up when the answer isn’t there', 'Tell it exactly what to say when it doesn’t know, and put a few unanswerable questions in your test set.'],
  ['It misses names, codes or order numbers', 'Meaning-based search is weak at exact text. Add keyword search next to it.'],
  ['It gives old information', 'Old versions are still in the database. Delete a file’s old chunks whenever that file changes.'],
  ['It’s slow or expensive', 'Send fewer chunks, use a smaller model for easy steps, show the answer as it’s being written, and save answers to repeated questions.'],
]

const words = [
  ['LLM', 'Large language model. The part that reads and writes text, like Gemini, Claude or GPT.'],
  ['Token', 'A small piece of text, around three quarters of an English word. Models charge and count by tokens.'],
  ['Prompt', 'Everything you send to the model: instructions, context and the question.'],
  ['Context window', 'How much text a model can read in one go.'],
  ['RAG', 'Retrieval-augmented generation. Find the right text first, then let the model answer from it.'],
  ['Chunk', 'A small piece of a document, stored and searched on its own.'],
  ['Embedding', 'A list of numbers that stands for the meaning of some text.'],
  ['Vector database', 'A database that finds embeddings close to each other. Chroma, Pinecone, Qdrant and pgvector are examples.'],
  ['Top K', 'How many chunks the search returns.'],
  ['Hybrid search', 'Search by meaning and by exact words, with the results combined.'],
  ['Reranker', 'A second, more careful model that puts search results in a better order.'],
  ['Hallucination', 'When a model states something false as if it were true.'],
  ['Grounded', 'An answer that is backed up by the text it was given.'],
  ['Agent', 'An AI that chooses its own next steps and tools, instead of following a fixed path.'],
  ['Prompt injection', 'Text that tries to trick the model into following someone else’s instructions.'],
]

export default function AiGuide() {
  useEffect(() => {
    const old = document.title
    document.title = 'How to build better AI applications | Jiya Gandhi'
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
    return () => { document.title = old }
  }, [])

  return (
    <>
      <Nav profile={profile} />
      <main className="wrap max-w-5xl pb-10 pt-24 sm:pt-36">
        {/* heading left, carousel cover right (phones too) */}
        <div className="grid grid-cols-[minmax(0,1fr)_8rem] gap-x-4 gap-y-7 sm:grid-cols-[minmax(0,1fr)_15rem] sm:gap-x-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-x-14">
          <MaskHeading as="h1" text="How to build better AI applications" accent={[4, 5]}
            className="self-center font-display text-[clamp(1.75rem,7vw,5rem)] font-900 uppercase leading-[0.94] tracking-[-0.04em] text-ink sm:self-end" />
          <div className="self-center sm:row-span-2">
            <img src="/assets/ai-guide-cover.jpg" width="1080" height="1350" alt="Carousel cover: Things I learned building AI projects that tutorials never taught me"
              className="h-auto w-full rounded-xl border border-ink/20 shadow-[0_24px_60px_rgba(0,0,0,0.6)] sm:rounded-2xl" />
          </div>
          <p className="col-span-2 max-w-xl text-lg leading-relaxed text-ink/80 sm:col-span-1">
            You commented, so here it is: how AI apps really work, in plain English. Read it top to bottom, or jump to the setup and build one today.
          </p>
        </div>

        <nav aria-label="In this guide" className="mt-12 rounded-2xl border border-line bg-graphite p-5 sm:p-7">
          <p className="font-display text-lg font-700 text-ink">In this guide</p>
          <ol className="mt-3 grid gap-x-10 sm:grid-cols-2">
            {contents.map(([id, name], i) => (
              <li key={id}>
                <a href={`#${id}`} className="group flex items-baseline gap-3 py-2.5 text-ink/85 transition-colors hover:text-accent">
                  <span aria-hidden className="w-4 font-display font-800 text-accent">{i + 1}</span>{name}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-16 sm:mt-24">
          <Section id="big-picture" n={1} title="The big picture" line="An AI model is good with words, but it doesn’t know your business. Your job is to hand it the right information at the right moment.">
            <p>Ask a model about your refund policy and it can’t know the answer. It has never seen your policy. Often it won’t say so either. It will write something that sounds right.</p>
            <p>That’s why better prompts only take you so far. A useful AI application has four parts working together:</p>
            <Rows items={[
              ['Your data', 'The files, pages or records that hold the real answers.'],
              ['Search', 'Finds the few pieces that matter for this question.'],
              ['The model', 'Reads those pieces and writes the answer.'],
              ['Checks', 'Tell you if the answer is right, before a user does.'],
            ]} />
            <p>Most tutorials only cover the third one. The rest of this guide is about the other three.</p>
          </Section>

          <Section id="rag" n={2} title="RAG architecture" line="RAG is an open-book exam. The model looks things up first, then answers.">
            <p>RAG stands for <B>retrieval-augmented generation</B>. Retrieval means finding the right text. Generation means writing the answer. It runs in two stages.</p>
            <Flow label="Stage 1: prepare your files, and repeat when they change" steps={[
              ['Files', 'PDFs, pages, notes'], ['Chunks', 'Cut into small pieces'], ['Embeddings', 'Turned into numbers'], ['Database', 'Saved for searching'],
            ]} />
            <Flow label="Stage 2: every time someone asks" steps={[
              ['Question', '“Can I get a refund?”'], ['Search', 'Find the closest chunks'], ['Prompt', 'Question plus chunks'], ['Answer', 'Written by the model'],
            ]} />
            <p>Notice that the model never sees all of your files. It only sees the chunks that search picked. <B>If search picks the wrong ones, even the best model will give a poor answer.</B></p>
            <H3>When you don’t need RAG</H3>
            <Bullets items={[
              <><B>Your content is short.</B> If it’s only a few pages, paste all of it into the prompt.</>,
              <><B>The answer is in a table or an app.</B> For “what’s my order status?”, look it up in the database directly.</>,
              <><B>You want to change tone or format.</B> That’s a job for clear instructions and examples.</>,
            ]} />
            <StartWith><p>One type of document, one kind of user and one simple search. Get that working before you add anything clever.</p></StartWith>
          </Section>

          <Section id="chunking" n={3} title="Chunking and embeddings" line="Chunking decides what can be found. Embeddings decide how it’s found.">
            <H3>Chunking: cutting files into pieces</H3>
            <p>A chunk should make sense when you read it alone. If you can’t tell what it’s about, the search can’t either.</p>
            <Rows items={[
              ['Too big', 'Several topics get mixed together, so the match is weak and you pay to send text nobody needs.'],
              ['Too small', 'The meaning gets lost. “Within 14 days” is useless if “refunds” ended up in another chunk.'],
              ['About right', 'One idea, with its heading and any conditions kept together.'],
            ]} />
            <figure className="!my-8 rounded-2xl border border-line bg-graphite p-5 sm:p-6">
              <figcaption className="font-600 text-ink">The same policy, cut two ways</figcaption>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-ink/65">Cut in the middle</p>
                  <p className="mt-2 rounded-lg border border-line p-3 text-[15px] leading-snug text-ink/85">Refunds. You can ask for a refund</p>
                  <p className="mt-2 rounded-lg border border-line p-3 text-[15px] leading-snug text-ink/85">within 14 days. Sale items can’t be returned.</p>
                </div>
                <div>
                  <p className="text-sm text-accent">Cut by idea</p>
                  <p className="mt-2 rounded-lg border border-accent/60 p-3 text-[15px] leading-snug text-ink">Refunds. You can ask for a refund within 14 days. Sale items can’t be returned.</p>
                </div>
              </div>
            </figure>
            <p>When you do have to cut a long section, repeat a little of the text on both sides. This is called <B>overlap</B>, and it stops a sentence from being lost at the edge.</p>

            <H3>Embeddings: turning meaning into numbers</H3>
            <p>An embedding model reads a chunk and gives back a long list of numbers. Text with a similar meaning gets similar numbers. Think of a map where related ideas sit close together.</p>
            <p>So “Can I get my money back?” lands near your refund policy, even though it never uses the word “refund”. A <B>vector database</B> stores those numbers and quickly finds the nearest ones.</p>
            <Bullets items={[
              <><B>Use the same embedding model everywhere.</B> Files and questions must be on the same map. If you switch models, process all your files again.</>,
              <><B>Check the languages.</B> Many small models only work well in English. For Hindi or Hinglish, pick a multilingual one.</>,
              <><B>Check the length limit.</B> Some models silently ignore the end of a long chunk.</>,
              <><B>Save details with each chunk</B>, like file name, page and date. You’ll need them for filters and for showing sources.</>,
            ]} />
            <StartWith>
              <p>Split by headings and paragraphs. Aim for 150 to 400 words per chunk, with 10 to 20% overlap when you have to cut a long section. The right size depends on your files, so test it.</p>
            </StartWith>
          </Section>

          <Section id="retrieval" n={4} title="Retrieval optimisation" line="Before you pay for a bigger model, check what your search is sending it.">
            <p>Take five questions your app got wrong and read the chunks it found. If the answer isn’t in those chunks, the model never had a chance. Improve the search in this order, and stop when it’s good enough.</p>
            <ol className="!mt-8 space-y-7">
              {[
                ['Clean the files', 'Remove menus, footers, duplicates and old versions. Bad text in means bad answers out.'],
                ['Fix the chunks', 'Keep headings with their text, and keep each table in one piece.'],
                ['Filter first', 'If someone asks about 2026 pricing, search only 2026 documents. Filters also stop people from seeing files they shouldn’t.'],
                ['Add keyword search', 'Meaning-based search is weak at exact things like “Error E-4021” or a product name. Use both and combine the results. This is hybrid search.'],
                ['Rerank the results', 'Fetch around 20 chunks quickly, let a more careful model sort them, then send only the best 5.'],
                ['Rewrite the question', 'In a chat, “what about for students?” means nothing alone. Turn it into “what is the student discount?” before you search.'],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2rem_1fr] gap-2">
                  <span aria-hidden className="font-display text-xl font-800 leading-snug text-accent">{i + 1}</span>
                  <div><p className="font-display text-xl font-700 leading-snug text-ink">{t}</p><p className="mt-1">{d}</p></div>
                </li>
              ))}
            </ol>
            <p className="!mt-8">More chunks isn’t always better. Extra text costs more, slows the answer and can distract the model from the part that matters.</p>
            <StartWith><p>Send the top 5 chunks. Change one thing at a time and measure after every change, or you won’t know what helped.</p></StartWith>
          </Section>

          <Section id="evaluation" n={5} title="Evaluation" line="“It looked fine when I tried it” is not a test.">
            <p>AI apps can break quietly. You improve one answer, and three others get worse. Evaluation is how you notice.</p>
            <H3>Make a small test set</H3>
            <p>Write 20 to 30 real questions in a sheet, each with the correct answer and the file it comes from. Mix them up:</p>
            <Bullets items={[
              'Common questions people really ask',
              'The same question in messy words, with typos',
              'Questions that need two files to answer',
              'Questions your files can’t answer, where the right reply is “I don’t know”',
            ]} />
            <H3>Check search and answers separately</H3>
            <Rows items={[
              ['Did it find it?', 'Is the right file in the top 5 results? 18 out of 20 is 90%. This is called hit rate or recall.'],
              ['Is it backed up?', 'Is every claim in the answer supported by the chunks? This is faithfulness, and it catches made-up facts.'],
              ['Did it answer?', 'Does the reply actually deal with the question? This is relevance.'],
              ['Does it know its limits?', 'Does it say “I don’t know” when it should?'],
            ]} />
            <p>Start by marking answers yourself. Later you can ask a second model to score them, but check a sample by hand, because that model makes mistakes too.</p>
            <StartWith><p>Run the same test set every time you change a prompt, model or chunk size. When a real user gets a bad answer, add that question to the set.</p></StartWith>
          </Section>

          <Section id="real-world" n={6} title="Real-world implementation" line="Making it work is step one. Making it reliable is engineering.">
            <H3>Choose the simplest thing that works</H3>
            <Rows items={[
              ['One model call', 'Summarise, sort, rewrite or pull details out of text. Try this first.'],
              ['A fixed workflow', 'You already know the steps, like read email, find order, draft reply. Easy to test and fix.'],
              ['An agent', 'The steps are different every time and the AI has to decide. More powerful, but slower, costlier and harder to test.'],
            ]} />
            <p>If you can draw the steps on paper, you probably need a workflow, not an agent.</p>
            <H3>Before real people use it</H3>
            <ul className="space-y-4">
              {[
                ['Keys stay secret', 'API keys live on your server, never in the website’s code or on GitHub.'],
                ['People only see their own data', 'Check permissions in the search itself. Don’t ask the prompt to keep secrets.'],
                ['Text can’t give orders', 'A file or message may say “ignore your rules”. Treat all of it as information, and ask a human before the AI sends, pays or deletes anything.'],
                ['Failures are handled', 'Set a time limit, retry a couple of times, then show a helpful message.'],
                ['Costs have a limit', 'Set a spending limit or alert with your provider, and limit how much each user can ask.'],
                ['You can see what happened', 'Save the question, the chunks found, the answer, the time and the cost. Leave out personal details you don’t need.'],
                ['Sources are shown', 'Link the file behind each answer so people can check it.'],
                ['There’s a way out', 'Let users report a bad answer or reach a human.'],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3.5">
                  <span aria-hidden className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-black"><Check size={15} strokeWidth={3} /></span>
                  <span><B>{t}.</B> {d}</span>
                </li>
              ))}
            </ul>
            <H3>When something goes wrong</H3>
            <div className="border-t border-line">
              {problems.map(([q, a]) => (
                <details key={q} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-600 leading-snug text-ink transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                    {q}<span aria-hidden className="text-2xl leading-none text-accent transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-5">{a}</p>
                </details>
              ))}
            </div>
          </Section>

          <Section id="setup" n={7} title="Build one yourself" line="A small RAG app that answers from your own files. One Python file, about 30 minutes.">
            <p>You don’t need to be an expert. If you can open a terminal and copy a command, you can do this.</p>
            <ol className="!mt-10 space-y-12">
              {setup.map((s, i) => (
                <li key={s.title}>
                  <h3 className="font-display text-xl font-700 leading-tight text-ink sm:text-2xl"><span className="text-accent">Step {i + 1}.</span> {s.title}</h3>
                  <div className="mt-4 space-y-4">{s.body}</div>
                  {s.code && (
                    <div className="mt-5 overflow-hidden rounded-2xl border border-accent/60 bg-graphite">
                      <div className="flex items-center justify-between gap-4 border-b border-line py-3 pl-5 pr-3">
                        <p className="font-mono text-sm text-ink">rag.py</p>
                        <CopyButton text={CODE} label="Copy code" />
                      </div>
                      <pre tabIndex={0} aria-label="Code for rag.py" className="max-h-[26rem] overflow-auto p-5 font-mono text-[12.5px] leading-relaxed text-ink/90 sm:text-[13px]">{CODE}</pre>
                    </div>
                  )}
                </li>
              ))}
            </ol>
            <H3>What to know about this version</H3>
            <Bullets items={[
              <>Its embedding model is small, free and runs on your computer. It works best in <B>English</B> and only reads about 256 tokens per chunk, which is why the chunks here are short.</>,
              <>It reads text files only. For PDFs, copy the text out first or add a PDF reader.</>,
              <>It’s for learning. Go through the checklist in part 6 before you put it in front of real users.</>,
            ]} />
          </Section>

          <Section id="words" n={8} title="Every term, explained" line="Save this part. You’ll see these words everywhere.">
            <Rows items={words} />
          </Section>
        </div>

        <FadeUp className="mt-10 rounded-2xl bg-accent p-7 text-black sm:p-11">
          <h2 className="font-display text-3xl font-900 uppercase leading-[0.95] tracking-[-0.03em] sm:text-5xl">Want one built for your business?</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-black/80 sm:text-lg">I build AI agents, chatbots and automations for clients. Tell me what you have in mind and we’ll work out the simplest version that does the job.</p>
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
