import { useEffect, useRef } from 'react'
import type { Reel } from '../content/reels'

/** Muted looping preview that only plays while on screen. */
export default function VideoPlayer({ reel }: { reel: Reel }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(
      ([e]) => (e?.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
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
