import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import Roll from './Roll'

type Common = {
  label: string
  /** Shown instead of `label` when the pill is too narrow for it (needs the pill to be a size container: `.pkg-cta`). */
  short?: string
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

/**
 * The site's button (after the package CTAs): a pill and a stand-alone circle 8px beside it.
 * On hover the right circle folds away and a twin comes in from the left; the label rolls.
 */
function Inner({ label, short, dir = 'right', icon }: Common) {
  const mark = icon ?? <Arrow dir={dir} />
  return (
    <>
      <span className="split-dot split-l" aria-hidden>
        {mark}
      </span>
      <span className="split-pill">
        {short ? (
          <>
            <span className="lbl-full">
              <Roll text={label} />
            </span>
            <span className="lbl-short">
              <Roll text={short} />
            </span>
          </>
        ) : (
          <Roll text={label} />
        )}
      </span>
      <span className="split-dot split-r" aria-hidden>
        {mark}
      </span>
    </>
  )
}

export function ButtonLink({
  label,
  short,
  variant = 'pri',
  dir = 'right',
  icon,
  className = '',
  ...a
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...a} className={`split split-${variant} ${className}`}>
      <Inner label={label} short={short} dir={dir} icon={icon} />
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
    <button {...b} type={type} className={`split split-${variant} ${className}`}>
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
