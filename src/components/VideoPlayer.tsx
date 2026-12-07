import { useEffect, useRef } from 'react'
import type { Reel } from '../content/reels'
import { isPaused, subscribePause } from '../motion/pause'

/** Muted looping preview that only plays while on screen and motion isn't paused. */
export default function VideoPlayer({ reel }: { reel: Reel }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    let inView = false
    const sync = () => (inView && !isPaused() ? v.play().catch(() => {}) : v.pause())
    const io = new IntersectionObserver(
      ([e]) => {
        inView = Boolean(e?.isIntersecting)
        sync()
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    const unPause = subscribePause(sync)
    return () => {
      io.disconnect()
      unPause()
    }
  }, [])

  return (
    <video
      ref={ref}
      className="absolute inset-0 size-full object-cover"
      poster={reel.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={reel.description}
    >
      <source src={reel.webm} type="video/webm" />
      <source src={reel.mp4} type="video/mp4" />
    </video>
  )
}
