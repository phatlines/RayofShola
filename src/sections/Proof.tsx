import { testimonials } from '../content/testimonials'

/** Real client words only. Renders nothing until testimonials.ts has entries. */
export default function Proof() {
  if (!testimonials.length) return null

  return (
    <section aria-labelledby="proof-title" className="lace-ground py-20 md:py-28">
      <div className="mx-auto max-w-[90rem] px-5 md:px-10">
        <h2
          id="proof-title"
          className="font-display text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[0.95] font-black tracking-[-0.03em] uppercase"
        >
          In their words
        </h2>
        <ul className="mt-14 grid gap-12 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure>
                <blockquote className="text-2xl leading-snug md:text-3xl">“{t.quote}”</blockquote>
                <figcaption className="mt-4 font-semibold">
                  {t.name} · <span className="font-normal">{t.eventType}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
