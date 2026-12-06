// A reel hung like a fabric swatch tag: string, eyelet, 9:16 panel, paper label.
import type { CSSProperties } from 'react'
import type { Reel } from '../content/reels'
import VideoPlayer from './VideoPlayer'

type Props = {
  reel?: Reel
  label: string
  tone?: 'accent' | 'lace' | 'ink'
  tilt?: number
  className?: string
}

const toneClass = {
  accent: 'bg-accent text-ink',
  lace: 'bg-lace text-ink',
  ink: 'bg-ink text-lace',
}

export default function SwatchTag({
  reel,
  label,
  tone = 'accent',
  tilt = 0,
  className = '',
}: Props) {
  return (
    <figure
      className={`swatch relative origin-top ${className}`}
      style={{ '--tilt': `${tilt}deg` } as CSSProperties}
    >
      <span aria-hidden className="absolute -top-10 left-1/2 h-10 w-px bg-paper/70" />
      <div
        className={`relative aspect-[9/16] overflow-hidden rounded-md shadow-[0_18px_40px_-12px_rgb(0_0_0/0.45)] ${toneClass[tone]}`}
      >
        {reel ? (
          <VideoPlayer reel={reel} />
        ) : (
          // TODO(asset): replaced by a real reel once footage is encoded.
          <div className="lace-fill absolute inset-0 opacity-30" aria-hidden />
        )}
        <span
          aria-hidden
          className="absolute top-3 left-1/2 size-3.5 -translate-x-1/2 rounded-full border-2 border-paper bg-ground"
        />
      </div>
      <figcaption className="absolute inset-x-2.5 bottom-2.5 rounded-sm bg-paper px-2.5 py-2 text-[0.8125rem] leading-snug font-semibold text-ink">
        {reel ? reel.title : label}
      </figcaption>
    </figure>
  )
}
