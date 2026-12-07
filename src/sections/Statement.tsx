import { useRef } from 'react'
import { Stops } from '../components/Glint'
import { gsap, useGSAP } from '../motion/gsap'
import Frame from '../components/Frame'
import { reels } from '../content/reels'
import { site } from '../content/site'

/** The arch's frame, now full bleed: the words light up as you read them. */
export default function Statement() {
  const root = useRef<HTMLElement>(null)
  const words = site.statement.split(' ')

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.w',
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: 'top 60%',
              end: 'bottom 70%',
              scrub: true,
            },
          },
        )
        gsap.fromTo(
          '.statement > .frame',
          { scale: 1.15 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="statement keep-dark">
      <Frame reel={reels[0]} tone="t5">
        <div className="shade" />
      </Frame>
      <p>
        {words.map((w, i) => (
          <span key={i} aria-hidden>
            <span className="w inline-block">
              <Stops text={w} />
            </span>{' '}
          </span>
        ))}
        <span className="sr-only">{site.statement}</span>
      </p>
      <span className="tc label left-6">4K · 9:16</span>
      <span className="tc label right-6">{reels[0] ? reels[0].title : 'Reel coming soon'}</span>
    </section>
  )
}
