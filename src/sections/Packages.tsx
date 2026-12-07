import { addOns, packages, type Package } from '../content/pricing'
import { site } from '../content/site'
import { ButtonLink } from '../components/Button'
import Dots from '../components/Dots'

type Props = { onChoose: (id: Package['id']) => void }

export default function Packages({ onChoose }: Props) {
  return (
    <section id="packages" aria-labelledby="packages-title" className="px-6 py-24 md:py-36">
      <div className="mx-auto max-w-[90rem]">
        <h2
          id="packages-title"
          className="max-w-[18ch] font-display text-[clamp(2.4rem,5.4vw,5.5rem)] leading-[0.92] font-extrabold tracking-[-0.03em] uppercase"
        >
          Simple. Transparent. <span className="text-accent">Tailored for you.</span>
        </h2>

        <ul className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((p) => {
            const pop = p.mostPopular
            return (
              <li
                key={p.id}
                className={`relative flex flex-col rounded-[4px] p-6 md:p-7 lg:max-xl:p-5 ${
                  pop ? 'bg-paper text-ink' : 'bg-raise'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl leading-tight font-bold">{p.name}</h3>
                  {pop && (
                    <p className="label shrink-0 rounded-[2px] bg-accent px-2 py-1 text-on-accent">
                      Most popular
                    </p>
                  )}
                </div>
                <p
                  className={`mt-1.5 min-h-[3rem] leading-snug ${pop ? 'opacity-75' : 'text-mute'}`}
                >
                  {p.for}
                </p>
                <p className="mt-6 font-display text-7xl leading-none font-extrabold tracking-[-0.03em]">
                  £{p.price}
                </p>
                <dl className="label mt-7 grid gap-0">
                  {[
                    ['Coverage', p.coverage],
                    ['Edits', `${p.videos} (${p.length})`],
                    ['Delivered in', p.delivery],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className={`flex justify-between gap-4 border-t py-2.5 ${pop ? 'border-ink/15' : 'border-line'}`}
                    >
                      <dt className={pop ? 'opacity-70' : 'text-mute'}>{k}</dt>
                      <dd className="text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto pt-7">
                  <ButtonLink
                    href="#book"
                    onClick={() => onChoose(p.id)}
                    label={`Choose ${p.name.replace(/^The /, '')}`}
                    short={`Choose ${p.name.replace(/^The /, '').split(' ')[0]}`}
                    variant={pop ? 'ink' : 'ghost'}
                    className="split-in pkg-cta w-full"
                  />
                </div>
              </li>
            )
          })}
        </ul>

        <div className="mt-20 grid gap-12 border-t border-line pt-10 md:grid-cols-3">
          <div>
            <h3 className="label text-mute">Every package</h3>
            <ul className="mt-4 grid gap-2.5 text-lg">
              {site.includes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="label text-mute">Add-ons</h3>
            <dl className="mt-4 grid gap-2.5 text-lg">
              {addOns.map((a) => (
                <div key={a.id} className="flex justify-between gap-4">
                  <dt>{a.name}</dt>
                  <dd className="font-mono text-base">
                    {a.price === null
                      ? 'POA'
                      : `£${a.price}${a.id === 'extra-video' ? ' each' : ''}`}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="label text-mute">Perfect for</h3>
            <p className="mt-4 text-lg leading-relaxed">
              <Dots items={site.perfectFor} />
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
