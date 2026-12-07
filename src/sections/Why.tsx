import { site } from '../content/site'
import { Stops } from '../components/Glint'

export default function Why() {
  const [ask, answer] = site.comparison.punchline.split('? ')

  return (
    <section aria-labelledby="why-title" className="px-6 py-24 md:py-36">
      <div className="mx-auto max-w-[90rem]">
        <h2
          id="why-title"
          className="max-w-[16ch] font-display text-[clamp(2.4rem,5.4vw,5.5rem)] leading-[0.92] font-extrabold tracking-[-0.03em] uppercase"
        >
          Why book a content creator?
        </h2>
        <ul className="mt-16 border-t border-line">
          {site.reasons.map((r) => (
            <li
              key={r.title}
              className="group grid gap-3 border-b border-line py-7 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-baseline md:gap-10 md:py-9"
            >
              <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.02] font-bold tracking-[-0.015em] transition-transform duration-500 ease-drape group-hover:translate-x-2">
                {r.title}
              </h3>
              <p className="max-w-[44ch] text-lg leading-relaxed text-soft">{r.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-24 grid gap-px overflow-hidden rounded-[4px] bg-line md:mt-32 md:grid-cols-2">
          <p className="grid gap-3 bg-ground p-7 md:p-10">
            <span className="label text-mute">Traditional videographer</span>
            <span className="font-display text-[clamp(1.5rem,2.4vw,2.2rem)] leading-tight font-bold">
              Polished, cinematic keepsake
            </span>
          </p>
          <p className="grid gap-3 bg-paper p-7 text-ink md:p-10">
            <span className="label text-accent-ink">Mobile content creator</span>
            <span className="font-display text-[clamp(1.5rem,2.4vw,2.2rem)] leading-tight font-bold">
              Instant, social-ready memories
            </span>
          </p>
        </div>
        <p className="mt-12 font-display text-[clamp(2rem,4.4vw,4.4rem)] leading-[0.95] font-extrabold tracking-[-0.03em] uppercase">
          {ask}?{' '}
          <span className="text-accent">
            <Stops text={answer ?? ''} />
          </span>
        </p>
      </div>
    </section>
  )
}
