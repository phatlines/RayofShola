import { colourways, type Colourway } from '../theme/colourways'
import { packages } from '../content/pricing'
import { site } from '../content/site'
import { bookingMessage, quote, whatsappUrl, type Selection } from '../lib/booking'
import SwatchTag from '../components/SwatchTag'
import { ArrowIcon, WhatsAppIcon } from '../components/Icons'
import { reels } from '../content/reels'

type Props = {
  colourway: Colourway
  onColourway: (c: Colourway) => void
  selection: Selection
  onSelection: (s: Selection) => void
}

const hoursLabel = { 'short-sweet': '2h', essential: '4h', standard: '4–5h', premium: '8h' }

export default function Hero({ colourway, onColourway, selection, onSelection }: Props) {
  const { pkg, total } = quote(selection)
  const heroReels = reels.slice(0, 3)

  return (
    <section
      aria-labelledby="hero-title"
      className="relative mx-auto grid max-w-[90rem] gap-10 px-5 pt-8 pb-16 md:px-10 lg:min-h-[calc(100dvh-6rem)] lg:grid-cols-12 lg:gap-x-8 lg:pt-10"
    >
      <div className="flex flex-col lg:col-span-7">
        <div role="group" aria-label="Colour of the day" className="flex flex-wrap gap-2">
          {colourways.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={colourway === c.id}
              onClick={() => onColourway(c.id)}
              className="rounded-full border-2 border-paper/80 px-4 py-2 text-sm font-semibold transition-colors hover:border-paper aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-ink"
            >
              {c.label}
            </button>
          ))}
        </div>

        <h1
          id="hero-title"
          className="mt-8 font-display text-[clamp(2.6rem,6.6vw+0.4rem,8.25rem)] leading-[0.88] font-black tracking-[-0.035em] uppercase"
        >
          <span className="block">Capture.</span>
          <span className="block text-lace">Create.</span>
          <span className="mt-[0.08em] inline-block -rotate-1 bg-accent px-[0.12em] pb-[0.04em] text-ink">
            Connect.
          </span>
        </h1>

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
        </div>
      </div>

      <div className="relative flex flex-col gap-10 lg:col-span-5">
        <div className="relative pt-10" aria-label="Recent reels" role="group">
          <span
            aria-hidden
            className="absolute top-0 -right-10 -left-4 h-px bg-paper/60 lg:-right-10"
          />
          <div className="grid grid-cols-3 gap-3 md:gap-5">
            <SwatchTag reel={heroReels[0]} label="The entrance" tone="accent" tilt={-3} />
            <SwatchTag
              reel={heroReels[1]}
              label="On the dance floor"
              tone="lace"
              tilt={2}
              className="mt-10"
            />
            <SwatchTag
              reel={heroReels[2]}
              label="The little details"
              tone="ink"
              tilt={-1.5}
              className="mt-4"
            />
          </div>
        </div>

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
