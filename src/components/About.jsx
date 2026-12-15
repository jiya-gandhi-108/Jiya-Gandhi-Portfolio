import { ScrollHighlight } from './Motion'

// The pitch: lights up word by word as you scroll.
export default function About({ text }) {
  return (
    <section id="about" className="wrap py-24 sm:py-36">
      <ScrollHighlight
        text={text}
        className="max-w-6xl font-display text-[clamp(1.75rem,4.4vw,4rem)] font-700 leading-[1.08] tracking-[-0.025em] text-ink"
      />
    </section>
  )
}
