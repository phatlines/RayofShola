import { site } from '../content/site'
import Fold from '../components/Fold'

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="relative bg-lace py-20 text-ink md:py-28">
      <Fold className="text-lace" flip />
      <div className="mx-auto max-w-[90rem] px-5 md:px-10">
        <h2
          id="process-title"
          className="font-display text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[0.95] font-black tracking-[-0.03em] uppercase"
        >
          From your day to your feed
        </h2>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <span
            aria-hidden
            className="absolute top-3 right-0 left-0 hidden h-0.5 bg-ink md:block"
          />
          <span aria-hidden className="absolute top-0 bottom-0 left-3 w-0.5 bg-ink md:hidden" />
          {site.process.map((s) => (
            <li key={s.step} className="relative pl-12 md:pt-12 md:pl-0">
              <span
                aria-hidden
                className="absolute top-0 left-0 size-6.5 rounded-full border-[3px] border-ink bg-lace"
              />
              <h3 className="font-display text-3xl font-black uppercase">{s.step}</h3>
              <p className="mt-2 max-w-[28ch] text-lg leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
