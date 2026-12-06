import { addOns, packages, type Package } from '../content/pricing'
import { site } from '../content/site'
import Fold from '../components/Fold'

type Props = { onChoose: (id: Package['id']) => void }

export default function Packages({ onChoose }: Props) {
  return (
    <section
      id="packages"
      aria-labelledby="packages-title"
      className="relative scroll-mt-8 bg-ink py-20 text-paper md:py-32"
    >
      <Fold className="text-ink" flip />
      <div className="mx-auto max-w-[90rem] px-5 md:px-10">
        <h2
          id="packages-title"
          className="font-display text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[0.95] font-black tracking-[-0.03em] uppercase"
        >
          Simple. Transparent. <span className="text-lace">Tailored for you.</span>
        </h2>

        <div className="relative mt-20">
          <span
            aria-hidden
            className="absolute -top-10 right-0 left-0 hidden h-px bg-lace/60 lg:block"
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-start lg:gap-5">
            {packages.map((p, i) => (
              <li
                key={p.id}
                className={`relative flex flex-col rounded-md p-6 md:p-7 ${
                  p.mostPopular
                    ? 'bg-lace text-ink shadow-[0_24px_50px_-18px_rgb(0_0_0/0.7)] lg:mt-6'
                    : 'border-2 border-paper/25'
                } ${i % 2 && !p.mostPopular ? 'lg:mt-3' : ''}`}
              >
                <span
                  aria-hidden
                  className={`absolute -top-10 left-1/2 hidden h-10 w-px lg:block ${p.mostPopular ? 'bg-lace' : 'bg-paper/40'}`}
                />
                {p.mostPopular && (
                  <p className="absolute -top-3.5 right-5 -rotate-2 rounded-sm bg-accent px-3 py-1 text-sm font-semibold text-ink">
                    Most popular
                  </p>
                )}
                <h3 className="font-display text-xl font-black uppercase">{p.name}</h3>
                <p className="mt-1 min-h-[3rem] leading-snug opacity-85">{p.for}</p>
                <p className="mt-4 font-display text-6xl font-black tracking-tight">£{p.price}</p>
                <dl className="mt-5 grid gap-2.5 text-[0.9375rem]">
                  <div className="flex justify-between gap-4 border-t border-current/20 pt-2.5">
                    <dt>Coverage</dt>
                    <dd className="text-right font-semibold">{p.coverage}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-current/20 pt-2.5">
                    <dt>Edits</dt>
                    <dd className="text-right font-semibold">
                      {p.videos} ({p.length})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-current/20 pt-2.5">
                    <dt>Delivered in</dt>
                    <dd className="text-right font-semibold">{p.delivery}</dd>
                  </div>
                </dl>
                <a
                  href="#book"
                  onClick={() => onChoose(p.id)}
                  className={`mt-7 rounded-full px-5 py-3.5 text-center font-semibold transition-transform hover:-translate-y-0.5 ${
                    p.mostPopular ? 'bg-ink text-paper' : 'bg-paper text-ink'
                  }`}
                >
                  Choose {p.name.replace(/^The /, '')}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-3">
          <div>
            <h3 className="font-display text-lg font-black text-lace uppercase">Every package</h3>
            <ul className="mt-4 grid gap-2.5 text-lg">
              {site.includes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-lg font-black text-lace uppercase">Add-ons</h3>
            <dl className="mt-4 grid gap-2.5 text-lg">
              {addOns.map((a) => (
                <div key={a.id} className="flex justify-between gap-4">
                  <dt>{a.name}</dt>
                  <dd className="font-semibold">
                    {a.price === null
                      ? 'POA'
                      : `£${a.price}${a.id === 'extra-video' ? ' each' : ''}`}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="font-display text-lg font-black text-lace uppercase">Perfect for</h3>
            <p className="mt-4 text-lg leading-relaxed">{site.perfectFor.join(' · ')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
