import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { Reel } from '../content/reels'
import type { Colourway } from '../theme/colourways'
import SwatchTag from './SwatchTag'

const ClothScene = lazy(() => import('../three/ClothScene'))

export type TagSpec = {
  reel?: Reel
  label: string
  tone: 'accent' | 'lace' | 'ink'
  tilt: number
  offset?: string
}

const noSubscribe = () => () => {}

/** WebGL only where it will run well: WebGL2, motion allowed, a reasonably capable device. */
let capable: boolean | undefined
function canRunCloth() {
  return (capable ??= detect())
}
function detect() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  const nav = navigator as Navigator & { deviceMemory?: number }
  if ((nav.hardwareConcurrency ?? 4) < 4 || (nav.deviceMemory ?? 8) < 4) return false
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    return false
  }
}

/**
 * The hero's hanging reels. DOM tags are the content (prerendered, accessible, the fallback);
 * on capable devices a lazy cloth scene draws over them and they fade out visually.
 */
export default function HangingTags({
  tags,
  colourway,
}: {
  tags: TagSpec[]
  colourway: Colourway
}) {
  const group = useRef<HTMLDivElement>(null)
  // Server and first hydration pass say false; the client then checks the device once.
  const capable = useSyncExternalStore(noSubscribe, canRunCloth, () => false)
  const [idle, setIdle] = useState(false)
  const [live, setLive] = useState(false)
  const cloth = capable && idle

  // The cloth is a 240 KB chunk: fetch it only once the page has loaded and gone quiet, so it never competes with first paint.
  useEffect(() => {
    if (!capable) return
    let id = 0
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200))
    const start = () => (id = ric(() => setIdle(true), { timeout: 3000 }))
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      ;(window.cancelIdleCallback ?? window.clearTimeout)(id)
    }
  }, [capable])

  return (
    <div
      ref={group}
      role="group"
      aria-label="Recent reels"
      data-webgl={live ? 'on' : undefined}
      className="relative pt-10"
    >
      <span
        aria-hidden
        className="absolute top-0 -right-10 -left-4 h-px bg-paper/60 lg:-right-10"
      />
      <div className="grid grid-cols-3 gap-3 md:gap-5">
        {tags.map((t) => (
          <SwatchTag
            key={t.label}
            reel={t.reel}
            label={t.label}
            tone={t.tone}
            tilt={t.tilt}
            className={t.offset}
          />
        ))}
      </div>
      {cloth && (
        <Suspense fallback={null}>
          <ClothScene
            container={group}
            tags={tags}
            colourway={colourway}
            onReady={() => setLive(true)}
            onLost={() => setLive(false)}
          />
        </Suspense>
      )}
    </div>
  )
}
