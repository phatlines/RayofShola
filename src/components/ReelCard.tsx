import { useRef } from 'react'
import type { Reel } from '../content/reels'
import { prefersReducedMotion } from '../motion/gsap'
import Frame, { type Tone } from './Frame'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const CELLS = 66
const label = { wedding: 'Wedding', birthday: 'Birthday', event: 'Event', brand: 'Brand' }

/** Title decodes from scrambled letters. */
function decode(el: HTMLElement, target: string) {
  let f = 0
  const tick = () => {
    el.textContent = [...target]
      .map((c, i) => (c === ' ' || i < f / 2 ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
      .join('')
    if (f++ < target.length * 2) requestAnimationFrame(tick)
  }
  tick()
}

/** A 9:16 reel. Hover: the picture breaks into pixel blocks and the title decodes. */
export default function ReelCard({
  reel,
  title,
  category,
  tone,
  index,
}: {
  reel?: Reel
  title: string
  category: Reel['category']
  tone: Tone
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLSpanElement>(null)

  const onEnter = () => {
    if (prefersReducedMotion()) return
    if (titleRef.current) decode(titleRef.current, title)
    const cells = ref.current?.querySelectorAll<HTMLElement>('.px i') ?? []
    cells.forEach((c) => {
      c.style.transitionDelay = `${Math.random() * 220}ms`
      c.style.opacity = Math.random() < 0.55 ? '1' : '0'
    })
    window.setTimeout(
      () =>
        cells.forEach((c) => {
          c.style.transitionDelay = `${Math.random() * 220}ms`
          c.style.opacity = '0'
        }),
      320,
    )
  }

  const body = (
    <>
      <Frame reel={reel} tone={tone}>
        <div ref={ref} className="px" aria-hidden>
          {Array.from({ length: CELLS }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        {!reel && (
          <div className="open" aria-hidden>
            <span className="label">Reel soon</span>
          </div>
        )}
      </Frame>
      <div className="info label">
        <span ref={titleRef} className="title" aria-hidden>
          {title}
        </span>
        <span aria-hidden>
          {String(index + 1).padStart(2, '0')} · {label[category]}
        </span>
        <span className="sr-only">
          {title}, {label[category]}
          {reel ? '' : ', reel coming soon'}
        </span>
      </div>
    </>
  )

  // shortcut: a reel opens nothing yet; when full-length versions exist this becomes a link or player.
  return (
    <div className="reel" onPointerEnter={onEnter}>
      {body}
    </div>
  )
}
