// One authored icon set: 24px grid, 1.75 stroke, round caps.
import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const base = (p: P) => ({
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...p,
})

export const WhatsAppIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.4 18.6z" />
    <path d="M9.2 8.6c.2 2.7 2.6 5.1 5.3 5.4l1.1-1.2 1.6.8c-.2 1.1-1 1.7-2 1.7-3.7 0-7.6-3.9-7.6-7.6 0-1 .6-1.8 1.7-2l.8 1.6z" />
  </svg>
)

export const MailIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="M4 7l8 6 8-6" />
  </svg>
)

export const InstagramIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="16.8" cy="7.2" r=".6" fill="currentColor" />
  </svg>
)

export const ArrowIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const PlusIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const MinusIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14" />
  </svg>
)

/** Small play-head marker for link hovers and active list items. */
export const TriIcon = ({ flip, ...p }: P & { flip?: boolean }) => (
  <svg width={6} height={8} viewBox="0 0 6 8" fill="currentColor" aria-hidden {...p}>
    <path d={flip ? 'M6 0L0 4l6 4z' : 'M0 0l6 4-6 4z'} />
  </svg>
)
