// Phase 3 placeholder: proves tokens, colourway switching and prerendered content.
// The real funnel sections land in Phase 4 (see .impeccable/surfaces/src-pages-home-tsx.md).
import { colourways, useColourway } from '../theme/colourways'
import { site } from '../content/site'
import { packages } from '../content/pricing'

export default function Home() {
  const { colourway, setColourway } = useColourway()

  return (
    <main className="min-h-dvh p-6 md:p-14">
      <p className="font-script text-5xl">{site.name} ✦</p>

      <div className="mt-6 flex gap-2" role="group" aria-label="Colour of the day">
        {colourways.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={colourway === c.id}
            onClick={() => setColourway(c.id)}
            className="rounded-full border-2 border-paper px-4 py-2 font-semibold aria-pressed:border-accent aria-pressed:bg-accent"
          >
            {c.label}
          </button>
        ))}
      </div>

      <h1 className="mt-10 font-display text-6xl font-black uppercase leading-[0.86] md:text-9xl">
        Capture.
        <span className="block text-lace">Create.</span>
        <span className="block text-accent">Connect.</span>
      </h1>

      <p className="mt-8 max-w-xl text-lg">{site.hero.sub}</p>
      <p className="mt-4">From £{packages[0]!.price}</p>
    </main>
  )
}
