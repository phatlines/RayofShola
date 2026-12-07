import type { Reel } from '../content/reels'
import VideoPlayer from './VideoPlayer'

export type Tone = 't1' | 't2' | 't3' | 't4' | 't5' | 't6'
export const tones: Tone[] = ['t1', 't2', 't3', 't4', 't5', 't6']

/** A reel if there is one; otherwise moving event light in its place. TODO(asset): real reels replace every placeholder. */
export default function Frame({
  reel,
  tone,
  className = '',
  children,
}: {
  reel?: Reel
  tone: Tone
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div className={`frame ${tone} ${className}`}>
      {reel && <VideoPlayer reel={reel} />}
      {children}
    </div>
  )
}
