import { useRef } from 'react'
import { Stops } from '../components/Glint'
import { gsap, useGSAP } from '../motion/gsap'
import { site } from '../content/site'

/** Pinned word stack: each step lands in turn, the last one in coral. */
export default function Process() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.word span', { yPercent: 105 })
        gsap.set('.desc', { autoAlpha: 0, y: 20 })
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: '+=160%',
            scrub: 1,
            pin: true,
          },
        })
        gsap.utils.toArray<HTMLElement>('.row', root.current).forEach((row, i) => {
          tl.to(row.querySelector('.word span'), { yPercent: 0, ease: 'power3.out' }, i).to(
            row.querySelector('.desc'),
            { autoAlpha: 1, y: 0 },
            i + 0.3,
          )
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="process" aria-labelledby="process-title" className="stack-sec">
      <h2 id="process-title" className="label mb-5 text-mute">
        From your day to your feed
      </h2>
      <ol>
        {site.process.map((s) => (
          <li key={s.step} className="row">
            <p className="word">
              <span>
                <Stops text={s.line} />
              </span>
            </p>
            <p className="desc">
              <span className="label mb-1.5 block text-mute">{s.when}</span>
              {s.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
