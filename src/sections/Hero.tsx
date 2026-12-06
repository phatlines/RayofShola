import { colourways, type Colourway, type DyeOrigin } from '../theme/colourways'
import { packages } from '../content/pricing'

const fromPrice = Math.min(...packages.map((p) => p.price))
import { site } from '../content/site'
import { bookingMessage, quote, whatsappUrl, type Selection } from '../lib/booking'
import HangingTags from '../components/HangingTags'
import { ArrowIcon, WhatsAppIcon } from '../components/Icons'
import { reels } from '../content/reels'

type Props = {
  colourway: Colourway
  onColourway: (c: Colourway, origin?: DyeOrigin) => void
  selection: Selection
  onSelection: (s: Selection) => void
}

// TODO(asset): hero tags say so until a real reel fills them, as the Work grid does.
const placeholder = (reel: unknown, label: string) => (reel ? label : `${label} · reel coming soon`)

const hoursLabel = { 'short-sweet': '2h', essential: '4h', standard: '4–5h', premium: '8h' }

export default function Hero({ colourway, onColourway, selection, onSelection }: Props) {
  const { pkg, total } = quote(selection)
  const heroReels = reels.slice(0, 3)

  return (
    <section
      aria-labelledby="hero-title"
      className="relative mx-auto grid max-lg:overflow-x-clip max-w-[90rem] gap-10 px-5 pt-8 pb-16 md:px-10 lg:min-h-[calc(100dvh-6rem)] lg:grid-cols-12 lg:gap-x-8 lg:pt-10"
    >
      <div className="flex flex-col lg:col-span-7 xl:col-span-8">
        <div role="group" aria-label="Colour of the day" className="flex flex-wrap gap-2">
          {colourways.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={colourway === c.id}
              onClick={(e) => onColourway(c.id, { x: e.clientX, y: e.clientY })}
              className="rounded-full border-2 border-paper/80 px-4 py-2 text-sm font-semibold transition-colors hover:border-paper aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-ink"
            >
              {c.label}
            </button>
          ))}
        </div>

        <h1
          id="hero-title"
          className="mt-8 font-display text-[clamp(2.6rem,7vw+0.4rem,8rem)] leading-[0.88] font-black tracking-[-0.035em] uppercase"
        >
          <span className="block">Capture.</span>
          <span className="block text-lace">Create.</span>
          <span className="mt-[0.08em] inline-block -rotate-1 bg-accent px-[0.12em] pb-[0.04em] text-ink">
            Connect.
          </span>
        </h1>

        <div className="lg:mt-auto">
          <p className="mt-8 max-w-[34rem] text-lg leading-relaxed md:text-xl">
            <strong className="font-semibold">{site.hero.headline}</strong> {site.hero.sub}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#book"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-lg font-semibold text-paper transition-transform hover:-translate-y-0.5"
            >
              {site.hero.primaryCta} <ArrowIcon />
            </a>
            <a
              href="#work"
              className="inline-flex items-center rounded-full bg-paper px-7 py-4 text-lg font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              {site.hero.secondaryCta}
            </a>
            <a
              href="#packages"
              className="inline-flex items-center rounded-full border-2 border-paper/70 px-6 py-3.5 text-lg font-semibold hover:border-paper"
            >
              Packages from £{fromPrice}
            </a>
          </div>
        </div>
      </div>

      <div className="relative flex flex-col gap-10 lg:col-span-5 lg:justify-between xl:col-span-4">
        <HangingTags
          colourway={colourway}
          tags={[
            {
              reel: heroReels[0],
              label: placeholder(heroReels[0], 'The entrance'),
              tone: 'accent',
              tilt: -3,
            },
            {
              reel: heroReels[1],
              label: placeholder(heroReels[1], 'On the dance floor'),
              tone: 'lace',
              tilt: 2,
              offset: 'mt-10',
            },
            {
              reel: heroReels[2],
              label: placeholder(heroReels[2], 'The little details'),
              tone: 'ink',
              tilt: -1.5,
              offset: 'mt-4',
            },
          ]}
        />

        <form
          aria-label="Quick booking"
          className="rounded-md bg-paper p-5 text-ink shadow-[0_18px_40px_-14px_rgb(0_0_0/0.45)] md:p-6"
          onSubmit={(e) => {
            e.preventDefault()
            window.open(whatsappUrl(bookingMessage(selection)), '_blank', 'noopener')
          }}
        >
          <fieldset>
            <legend className="font-semibold">How long should I film?</legend>
            <div className="mt-3 grid grid-cols-4 overflow-hidden rounded-full border-2 border-ink">
              {packages.map((p) => (
                <label
                  key={p.id}
                  className="relative cursor-pointer py-2.5 text-center font-display text-base font-black has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
                >
                  <input
                    type="radio"
                    name="hero-package"
                    value={p.id}
                    checked={selection.packageId === p.id}
                    onChange={() => onSelection({ ...selection, packageId: p.id })}
                    className="sr-only"
                  />
                  {hoursLabel[p.id]}
                  <span className="sr-only"> coverage, {p.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className="mt-4 flex items-baseline gap-3" aria-live="polite">
            <span className="font-display text-5xl font-black tracking-tight">£{total}</span>
            <span className="text-sm leading-snug">
              {pkg.name} · {pkg.videos}
              <br />
              Delivered in {pkg.delivery}
            </span>
          </p>
          <button
            type="submit"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-paper transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon /> Book this on WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}
