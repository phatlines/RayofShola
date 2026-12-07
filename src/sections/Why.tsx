import { site } from '../content/site'
import { reelSlots } from '../content/reels'
import Frame from '../components/Frame'

/** "Traditional videographer = polished, cinematic keepsake" → label + title. */
const side = (line: string) => {
  const [label = '', title = ''] = line.split(' = ')
  return { label, title: title.charAt(0).toUpperCase() + title.slice(1) }
}
const film = side(site.comparison.traditional)
const feed = side(site.comparison.creator)

export default function Why() {
  const [ask, answer] = site.comparison.punchline.split('? ')
  const feedReel = reelSlots()[0]?.reel // her own first reel, once there is one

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

        {/* Best of both: the film and the feed, side by side at the same height, so the shapes tell it. */}
        <div className="mt-24 grid gap-12 md:mt-32 lg:grid-cols-12 lg:items-end lg:gap-10">
          {/* Same column and size as the FAQ heading; its last line sits level with the captions. */}
          <div className="lg:col-span-4">
            <h3 className="max-w-[18ch] font-display text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[0.92] font-extrabold tracking-[-0.03em] uppercase">
              {ask}? <span className="text-accent">{answer}</span>
            </h3>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-soft">
              {site.comparison.note}
            </p>
          </div>
          <div className="both lg:col-span-8">
            <figure className="both-film">
              <Frame tone="t2" className="aspect-video rounded-[3px]">
                <span className="cap label" aria-hidden>
                  <span>16:9</span>
                  <span>The film</span>
                </span>
              </Frame>
              <figcaption className="mt-4 grid gap-2">
                <span className="label text-mute">{film.label}</span>
                <span className="both-title">{film.title}</span>
              </figcaption>
            </figure>
            <figure className="both-feed">
              <Frame reel={feedReel} tone="t1" className="aspect-[9/16] rounded-[3px]">
                <span className="cap label" aria-hidden>
                  <span>9:16</span>
                  <span>The feed</span>
                </span>
              </Frame>
              <figcaption className="grid gap-2">
                <span className="label flex items-start gap-1.5">
                  {/* Sits on the first line when the label wraps. */}
                  <i aria-hidden className="mt-[3px] size-[7px] shrink-0 rounded-full bg-accent" />
                  {feed.label}
                </span>
                <span className="both-title">{feed.title}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
