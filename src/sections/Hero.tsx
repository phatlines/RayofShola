import { useRef } from 'react'
import { gsap, useGSAP } from '../motion/gsap'
import { getLenis } from '../motion/lenis'
import { isPaused, subscribePause } from '../motion/pause'
import { ButtonLink } from '../components/Button'
import Frame, { tones } from '../components/Frame'
import { TriIcon } from '../components/Icons'
import { packages } from '../content/pricing'
import { reelSlots } from '../content/reels'
import { site } from '../content/site'

const fromPrice = Math.min(...packages.map((p) => p.price))
const INTRO_KEY = 'ros-intro'

/** Bars fill, thicken and burst into the arch. Prerendered, switched on by the inline script in index.html. */
function Intro() {
  return (
    <div className="intro" aria-hidden>
      <div className="bars">
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="bar" />
        ))}
      </div>
      <span className="count label">000</span>
      <span className="note label">{site.name} · loading reels</span>
    </div>
  )
}

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const slots = reelSlots()
  const { occasions, deliverables } = site.hero

  useGSAP(
    () => {
      const html = document.documentElement
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const strip = q('.strip')[0] as HTMLElement
        const lines = q('h1 .ln > span')
        const chrome = [document.querySelector('[data-nav]'), ...q('.side-copy'), ...q('.side li')]

        // 1 · intro (once per visit), or a short reveal when it has already played
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
        gsap.set(lines, { yPercent: 110 })
        gsap.set(chrome, { autoAlpha: 0 })
        if (html.classList.contains('intro-on')) {
          const count = { v: 0 }
          const counter = document.querySelector('.intro .count')
          gsap.set('.arch', { clipPath: 'inset(50% 0 50% 0)' })
          tl.to('.intro .bar', {
            scaleX: 1,
            duration: 0.5,
            stagger: { each: 0.09, from: 'end' },
            ease: 'power2.out',
          })
            .to(
              count,
              {
                v: 100,
                duration: 1.1,
                ease: 'power1.inOut',
                onUpdate: () => {
                  if (counter) counter.textContent = String(Math.round(count.v)).padStart(3, '0')
                },
              },
              0,
            )
            .to('.intro .bar', { height: 14, duration: 0.45, ease: 'power3.inOut' })
            .to('.intro .bars', {
              scaleX: 6,
              scaleY: 3.2,
              autoAlpha: 0,
              duration: 0.6,
              ease: 'power3.in',
            })
            .to('.intro', { autoAlpha: 0, duration: 0.3 }, '<.35')
            .to(
              '.arch',
              { clipPath: 'inset(0% 0 0% 0)', duration: 1.3, ease: 'expo.inOut' },
              '<-.1',
            )
        }
        tl.to(lines, { yPercent: 0, duration: 1.2, stagger: 0.08 }, tl.duration() ? '-=.6' : 0.1)
          .to(chrome, { autoAlpha: 1, duration: 0.8, stagger: 0.04 }, '<.2')
          .add(() => {
            html.classList.remove('intro-on')
            sessionStorage.setItem(INTRO_KEY, '1')
            getLenis()?.start()
          })

        // 2/3 · film strip runs through the arch; the side lists track the frame at its centre
        const loopH = () => strip.scrollHeight / 2
        const run = gsap.to(strip, {
          y: () => -loopH(),
          duration: 26,
          ease: 'none',
          repeat: -1,
          modifiers: { y: (y: string) => `${parseFloat(y) % loopH()}px` },
        })
        const syncPause = () => run.paused(isPaused())
        syncPause()
        const unPause = subscribePause(syncPause)
        const lists = [q('.side.l li'), q('.side.r li')]
        let last = -1
        const track = () => {
          const first = strip.children[0] as HTMLElement | undefined
          if (!first) return
          const fh = first.offsetHeight + 10
          const idx =
            Math.floor((-Number(gsap.getProperty(strip, 'y')) + innerHeight / 2) / fh) %
            slots.length
          if (idx === last) return
          last = idx
          lists.forEach((list) =>
            list.forEach((li, i) => li.classList.toggle('on', i === idx % list.length)),
          )
        }
        gsap.ticker.add(track)

        // 4 · scroll: the arch opens to full bleed, the copy clears, the strip slows
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: '+=120%',
              scrub: 1,
              pin: true,
            },
          })
          .to(
            '.arch',
            { width: '100vw', top: 0, height: '100vh', borderRadius: 0, ease: 'power2.inOut' },
            0,
          )
          .to('.side.l', { xPercent: -140, autoAlpha: 0 }, 0)
          .to('.side.r', { xPercent: 140, autoAlpha: 0 }, 0)
          // Text leaves before the footage reaches it, so it never sits on the frame (light mode included).
          .to('h1', { yPercent: -18, autoAlpha: 0, duration: 0.1, ease: 'none' }, 0)
          // fromTo: the copy is still hidden by the intro when this is built, so a plain .to() would
          // record "hidden" as its start and scrolling back up would never show it again.
          .fromTo(
            '.side-copy',
            { y: 0, autoAlpha: 1 },
            { y: 60, autoAlpha: 0, duration: 0.1, ease: 'none', immediateRender: false },
            0,
          )
          .to(run, { timeScale: 0.15 }, 0)

        return () => {
          gsap.ticker.remove(track)
          unPause()
          html.classList.remove('intro-on')
          getLenis()?.start()
        }
      })

      mm.add('(prefers-reduced-motion: reduce)', () => html.classList.remove('intro-on'))
    },
    { scope: root },
  )

  const frames = [...slots, ...slots] // doubled for a seamless loop

  return (
    <section ref={root} aria-labelledby="hero-title" className="hero">
      <Intro />
      <div className="arch" aria-hidden>
        <div className="strip">
          {frames.map((s, i) => (
            <Frame key={i} reel={s.reel} tone={tones[i % tones.length]!}>
              <span className="cap label">
                <span>{s.title}</span>
                <span>{s.reel ? s.category : 'Reel soon'}</span>
              </span>
            </Frame>
          ))}
        </div>
      </div>
      <ul className="side l label" aria-hidden>
        {occasions.map((t) => (
          <li key={t}>
            <span className="tri">
              <TriIcon />
            </span>
            {t}
          </li>
        ))}
      </ul>
      <ul className="side r label" aria-hidden>
        {deliverables.map((t) => (
          <li key={t}>
            {t}
            <span className="tri">
              <TriIcon flip />
            </span>
          </li>
        ))}
      </ul>
      <div className="copy">
        <h1 id="hero-title" aria-label={site.tagline}>
          {site.tagline.split(' ').map((w, i, all) => (
            <span key={w} className="ln" aria-hidden>
              <span className={i === all.length - 1 ? 'text-accent' : undefined}>{w}</span>
            </span>
          ))}
        </h1>
        <div className="side-copy">
          <p>
            <strong className="font-semibold text-paper">{site.hero.headline}</strong>{' '}
            {site.hero.short}
          </p>
          <div className="flex flex-wrap gap-2 md:flex-nowrap">
            <ButtonLink href="#book" label={site.hero.primaryCta} className="split-in" />
            <ButtonLink
              href="#work"
              label={site.hero.secondaryCta}
              variant="ghost"
              dir="down"
              className="split-in"
            />
          </div>
          <span className="label text-mute">
            Packages from £{fromPrice} · {site.location.city}
          </span>
        </div>
      </div>
    </section>
  )
}
