import { useState } from 'react'
import Shell from '../components/Shell'
import Seo from '../components/Seo'
import ReelCard from '../components/ReelCard'
import Roll from '../components/Roll'
import { tones } from '../components/Frame'
import { InstagramIcon } from '../components/Icons'
import { reelSlots } from '../content/reels'
import { site } from '../content/site'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'wedding', label: 'Weddings' },
  { id: 'birthday', label: 'Birthdays' },
  { id: 'event', label: 'Events' },
  { id: 'brand', label: 'Brands' },
] as const

export default function WorkPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]['id']>('all')
  const slots = reelSlots()
  const shown = slots.filter((s) => filter === 'all' || s.category === filter)

  return (
    <>
      <Seo
        title={`Work: wedding, birthday and brand reels | ${site.name}`}
        description={`Reels, TikToks and Stories cut from weddings, birthdays and brand events in ${site.location.city}. Filter by event type.`}
        path="/work"
      />
      <Shell>
        <section aria-labelledby="work-title" className="px-6 pt-44 pb-24 md:pt-52">
          <div className="mx-auto max-w-[90rem]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h1
                id="work-title"
                className="font-display text-[clamp(3rem,8vw,8rem)] leading-[0.86] font-extrabold tracking-[-0.03em] uppercase"
              >
                The <span className="text-accent">work</span>
              </h1>
              <div
                role="group"
                aria-label="Filter reels"
                className="flex flex-wrap gap-x-5 gap-y-2"
              >
                {filters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={filter === f.id}
                    onClick={() => setFilter(f.id)}
                    className="label border-b border-transparent py-1.5 text-mute transition-colors hover:text-paper aria-pressed:border-accent aria-pressed:text-paper"
                  >
                    <Roll text={f.label} />
                  </button>
                ))}
              </div>
            </div>

            <ul className="reel-grid mt-14 grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
              {shown.map((s, i) => (
                <li key={s.title}>
                  <ReelCard {...s} tone={tones[i % tones.length]!} index={i} />
                </li>
              ))}
            </ul>
            {shown.length === 0 && <p className="pt-10 text-lg">No reels in this category yet.</p>}

            <a
              href={site.contact.instagram}
              target="_blank"
              rel="noopener"
              className="lnk mt-16 inline-flex items-center gap-2 font-semibold"
            >
              <InstagramIcon /> <Roll text={`More on Instagram ${site.contact.instagramHandle}`} />
            </a>
          </div>
        </section>
      </Shell>
    </>
  )
}
