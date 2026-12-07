import { testimonials } from '../content/testimonials'

/** Real client words only. Renders nothing until testimonials.ts has entries. */
export default function Proof() {
  if (!testimonials.length) return null

  return (
    <section aria-labelledby="proof-title" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-[90rem]">
        <h2
          id="proof-title"
          className="font-display text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[0.92] font-extrabold tracking-[-0.03em] uppercase"
        >
          In their words
        </h2>
        <ul className="mt-14 grid gap-12 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure>
                <blockquote className="font-display text-2xl leading-snug font-semibold md:text-3xl">
                  “{t.quote}”
                </blockquote>
                <figcaption className="label mt-4 text-mute">
                  {t.name} · {t.eventType}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
