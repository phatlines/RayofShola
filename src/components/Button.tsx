import type { AnchorHTMLAttributes, ButtonHTMLAttributes, PointerEvent, ReactNode } from 'react'
import Roll from './Roll'

type Common = {
  label: string
  variant?: 'pri' | 'ghost' | 'ink' | 'outline'
  dir?: 'right' | 'down'
  icon?: ReactNode
  className?: string
}

const Arrow = ({ dir }: { dir: 'right' | 'down' }) => (
  <svg
    width={14}
    height={14}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    aria-hidden
  >
    <path d={dir === 'down' ? 'M8 3v10M4 9l4 4 4-4' : 'M3 8h10M9 4l4 4-4 4'} />
  </svg>
)

// The fill spreads from wherever the pointer came in.
const track = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
}

function Inner({ label, dir = 'right', icon }: Common) {
  return (
    <>
      <Roll text={label} />
      <span className="chip">
        {/* drawn twice: one slides out as its twin slides in */}
        {icon ? (
          <>
            {icon}
            {icon}
          </>
        ) : (
          <>
            <Arrow dir={dir} />
            <Arrow dir={dir} />
          </>
        )}
      </span>
    </>
  )
}

export function ButtonLink({
  label,
  variant = 'pri',
  dir = 'right',
  icon,
  className = '',
  ...a
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...a} data-dir={dir} onPointerEnter={track} className={`btn btn-${variant} ${className}`}>
      <Inner label={label} dir={dir} icon={icon} />
    </a>
  )
}

export function Button({
  label,
  variant = 'pri',
  dir = 'right',
  icon,
  className = '',
  type = 'button',
  ...b
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...b}
      type={type}
      data-dir={dir}
      onPointerEnter={track}
      className={`btn btn-${variant} ${className}`}
    >
      <Inner label={label} dir={dir} icon={icon} />
    </button>
  )
}

/** "Book a call" (after the avin build): a dark circle at the start widens across the pill, chevrons running inside. */
export function CallLink({
  label,
  className = '',
  ...a
}: { label: string; className?: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...a} className={`call ${className}`}>
      <span className="call-fill" aria-hidden>
        <svg viewBox="0 0 84 12">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path
              key={i}
              d={`M${i * 12 + 3} 2l4 4-4 4`}
              style={{ '--i': i } as React.CSSProperties}
            />
          ))}
        </svg>
      </span>
      <span>{label}</span>
    </a>
  )
}

/**
 * Package CTA: pill and a stand-alone circle beside it. On hover the right circle folds away and a
 * twin comes in from the left, so nothing travels the full width (lighter on small screens).
 */
export function SplitLink({
  label,
  variant = 'ghost',
  className = '',
  ...a
}: {
  label: string
  variant?: 'ghost' | 'ink'
  className?: string
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...a} className={`split split-${variant} ${className}`}>
      <span className="split-dot split-l" aria-hidden>
        <Arrow dir="right" />
      </span>
      <span className="split-pill">
        <Roll text={label} />
      </span>
      <span className="split-dot split-r" aria-hidden>
        <Arrow dir="right" />
      </span>
    </a>
  )
}
