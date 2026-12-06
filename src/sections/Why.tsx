import { site } from '../content/site'
import Fold from '../components/Fold'
import { PlusIcon } from '../components/Icons'

export default function Why() {
  return (
    <section aria-labelledby="why-title" className="relative bg-accent py-20 text-ink md:py-32">
      <Fold className="text-accent" />
      <div className="mx-auto max-w-[90rem] px-5 md:px-10">
        <h2
          id="why-title"
          className="max-w-4xl font-display text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[0.95] font-black tracking-[-0.03em] uppercase"
        >
          Why book a content creator?
        </h2>
        <ul className="mt-14 grid gap-x-12 border-t-2 border-ink md:grid-cols-2">
          {site.reasons.map((r) => (
            <li key={r.title} className="border-b-2 border-ink py-7 md:py-9">
              <h3 className="font-display text-2xl leading-tight font-black uppercase md:text-[1.75rem]">
                {r.title}
              </h3>
              <p className="mt-3 max-w-[38ch] text-lg leading-relaxed">{r.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid items-stretch gap-4 md:mt-28 md:grid-cols-[1fr_auto_1fr]">
          <p className="rounded-md border-2 border-ink p-6 text-xl leading-snug md:p-8">
            <strong className="block font-display text-sm tracking-wide uppercase">
              Traditional videographer
            </strong>
            <span className="mt-2 block">Polished, cinematic keepsake</span>
          </p>
          <PlusIcon
            width={40}
            height={40}
            strokeWidth={2.5}
            className="self-center justify-self-center"
          />
          <p className="rounded-md bg-ink p-6 text-xl leading-snug text-paper md:p-8">
            <strong className="block font-display text-sm tracking-wide text-lace uppercase">
              Mobile content creator
            </strong>
            <span className="mt-2 block">Instant, social-ready memories</span>
          </p>
        </div>
        <p className="mt-10 font-display text-[clamp(1.75rem,3.4vw,3.25rem)] leading-tight font-black tracking-[-0.02em] uppercase">
          {site.comparison.punchline}
        </p>
      </div>
    </section>
  )
}
