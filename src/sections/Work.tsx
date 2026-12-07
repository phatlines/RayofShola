import { useRef } from 'react'
import { Stops } from '../components/Glint'
import { gsap, useGSAP } from '../motion/gsap'
import ReelCard from '../components/ReelCard'
import Frame, { tones } from '../components/Frame'
import Roll from '../components/Roll'
import { TriIcon } from '../components/Icons'
import { reelSlots } from '../content/reels'

/** Home: the reel band rises from below, then runs left with the scroll. */
export default function Work() {
  const root = useRef<HTMLElement>(null)
  const band = useRef<HTMLDivElement>(null)
  const slots = reelSlots()

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const el = band.current!
        gsap.set('.reel', { yPercent: 120 })
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: () => `+=${el.scrollWidth + innerHeight * 0.4}`,
              scrub: 1,
              pin: true,
              invalidateOnRefresh: true,
            },
          })
          .to('.reel', { yPercent: 0, stagger: 0.08, duration: 0.5, ease: 'power3.out' })
          .to(
            el,
            { x: () => -Math.max(0, el.scrollWidth - innerWidth), ease: 'none', duration: 2 },
            '>-.1',
          )
          .to('.bg', { xPercent: -4, scale: 1.08, ease: 'none', duration: 2.4 }, 0)
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="band-sec">
      <Frame tone="t2" className="bg" />
      <div className="head">
        <h2
          id="work-title"
          className="max-w-[14ch] font-display text-[clamp(2rem,4vw,3.8rem)] leading-[0.95] font-bold tracking-[-0.02em]"
        >
          <Stops text="Recent reels." />
        </h2>
        <a href="/work" className="lnk label inline-flex items-center text-paper">
          <span className="tri">
            <TriIcon className="mr-[5px]" />
          </span>
          <Roll text="All work" />
        </a>
      </div>
      <div ref={band} className="band">
        {slots.map((s, i) => (
          <ReelCard key={s.title} {...s} tone={tones[i % tones.length]!} index={i} />
        ))}
      </div>
    </section>
  )
}
