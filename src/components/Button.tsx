import { useEffect, useRef } from 'react'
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
    className={`arr-${dir}`}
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

/**
 * Swipe to book (after the iPhone's slide to answer): drag the dark circle across the pill to open the link.
 * A tap only nudges it as a hint; Enter (keyboard, screen readers) still follows the link, and the WhatsApp
 * link beside it is the single-tap path (WCAG 2.5.7).
 */
export function CallLink({
  label,
  className = '',
  ...a
}: { label: string; className?: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const ref = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let from = -1 // pointer x at the start of a drag; -1 when idle
    let x = 0
    let max = 0
    let pressedAt = 0
    let allow = false // lets through the one click the completed swipe makes
    let reset = 0
    const set = (v: number) => {
      x = v
      el.style.setProperty('--x', `${v}px`)
      el.style.setProperty('--p', String(max ? v / max : 0))
    }
    const down = (e: PointerEvent) => {
      if (e.button !== 0 || el.classList.contains('is-done')) return
      pressedAt = performance.now()
      max = el.clientWidth - 54 // pill minus the 42px circle and its 6px insets
      from = e.clientX
      el.setPointerCapture(e.pointerId)
      el.classList.add('is-drag')
    }
    const move = (e: PointerEvent) => {
      if (from >= 0) set(Math.min(max, Math.max(0, e.clientX - from)))
    }
    const up = () => {
      if (from < 0) return
      from = -1
      el.classList.remove('is-drag')
      if (x >= max * 0.85) {
        set(max)
        el.classList.add('is-done')
        allow = true
        el.click()
        reset = window.setTimeout(() => {
          el.classList.remove('is-done')
          set(0)
        }, 1400)
      } else {
        if (x < 4) {
          el.classList.remove('is-hint')
          void el.offsetWidth // restart the nudge
          el.classList.add('is-hint')
        }
        set(0)
      }
    }
    const click = (e: MouseEvent) => {
      if (allow) {
        allow = false
        return
      }
      // A tap or a short drag is not a swipe. Clicks with no press before them (Enter, screen readers) pass.
      if (performance.now() - pressedAt < 1500) e.preventDefault()
    }
    const hinted = () => el.classList.remove('is-hint')
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('click', click)
    el.addEventListener('animationend', hinted)
    return () => {
      clearTimeout(reset)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      el.removeEventListener('click', click)
      el.removeEventListener('animationend', hinted)
    }
  }, [])

  return (
    <a {...a} ref={ref} draggable={false} className={`call ${className}`}>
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
      <span className="call-lbl">{label}</span>
    </a>
  )
}
