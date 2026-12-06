import { useState } from 'react'
import { reels, type Reel } from '../content/reels'
import { site } from '../content/site'
import SwatchTag from '../components/SwatchTag'
import { InstagramIcon } from '../components/Icons'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'wedding', label: 'Weddings' },
  { id: 'birthday', label: 'Birthdays' },
  { id: 'event', label: 'Events' },
  { id: 'brand', label: 'Brands' },
] as const

// TODO(asset): until real reels are encoded, these labelled placeholders hold the layout.
const placeholders: { label: string; category: Reel['category'] }[] = [
  { label: 'Wedding entrance', category: 'wedding' },
  { label: '30th birthday', category: 'birthday' },
  { label: 'Brand launch night', category: 'brand' },
  { label: 'Guests on the dance floor', category: 'event' },
  { label: 'Getting ready', category: 'wedding' },
  { label: 'Product in hand', category: 'brand' },
]

const tones = ['accent', 'lace', 'ink'] as const
const tilts = [-2.5, 1.5, -1, 2, -2, 1]

export default function Work({ as: Heading = 'h2' }: { as?: 'h1' | 'h2' }) {
  const [filter, setFilter] = useState<(typeof filters)[number]['id']>('all')
  const items = reels.length
    ? reels.map((r) => ({ reel: r, label: r.title, category: r.category }))
    : placeholders.map((p) => ({ reel: undefined, ...p }))
  const shown = items.filter((i) => filter === 'all' || i.category === filter)

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="lace-ground scroll-mt-8 py-20 md:py-32"
    >
      <div className="mx-auto max-w-[90rem] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading
            id="work-title"
            className="max-w-3xl font-display text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[0.95] font-black tracking-[-0.03em] uppercase"
          >
            Swatches cut from the day
          </Heading>
          <div role="group" aria-label="Filter reels" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className="rounded-full border-2 border-paper/70 px-4 py-2 text-sm font-semibold hover:border-paper aria-pressed:border-paper aria-pressed:bg-paper aria-pressed:text-ink"
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-16">
          <span aria-hidden className="absolute -top-10 right-0 left-0 h-px bg-paper/60" />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-16 pt-10 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-6">
            {shown.map((item, i) => (
              <li key={item.label} className={i % 2 ? 'lg:mt-12' : ''}>
                <SwatchTag
                  reel={item.reel}
                  label={item.reel ? item.label : `${item.label} · reel coming soon`}
                  tone={tones[i % 3]}
                  tilt={tilts[i % tilts.length]}
                />
              </li>
            ))}
          </ul>
          {shown.length === 0 && <p className="pt-10 text-lg">No reels in this category yet.</p>}
        </div>

        <a
          href={site.contact.instagram}
          target="_blank"
          rel="noopener"
          className="mt-16 inline-flex items-center gap-2 font-semibold underline decoration-2 hover:decoration-lace"
        >
          <InstagramIcon /> More every week on Instagram {site.contact.instagramHandle}
        </a>
      </div>
    </section>
  )
}
