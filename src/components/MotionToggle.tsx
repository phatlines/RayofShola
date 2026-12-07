import { useSyncExternalStore } from 'react'
import { isPaused, setPaused, subscribePause } from '../motion/pause'

/** Pause ↔ play, beside the theme switch (icons cross-fade in CSS). Hidden under reduced motion, where nothing loops. */
export default function MotionToggle() {
  const paused = useSyncExternalStore(subscribePause, isPaused, () => false)
  return (
    <button
      type="button"
      className="theme-btn motion-btn"
      aria-label="Pause motion"
      aria-pressed={paused}
      onClick={() => setPaused(!paused)}
    >
      <svg
        className="is-pause"
        viewBox="0 0 24 24"
        width={18}
        height={18}
        fill="currentColor"
        aria-hidden
      >
        <rect x="6.5" y="5.5" width="3.5" height="13" rx="1" />
        <rect x="14" y="5.5" width="3.5" height="13" rx="1" />
      </svg>
      {/* The triangle's centroid, not its box, sits on the centre, so it looks centred. */}
      <svg
        className="is-play"
        viewBox="0 0 24 24"
        width={18}
        height={18}
        fill="currentColor"
        aria-hidden
      >
        <path d="M8.5 5.5v13l10.5-6.5z" />
      </svg>
    </button>
  )
}
