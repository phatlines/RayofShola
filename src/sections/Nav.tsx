import { useEffect, useRef, useState } from 'react'
import Logo from '../components/Logo'
import Roll from '../components/Roll'
import Frame from '../components/Frame'
import ThemeToggle from '../components/ThemeToggle'
import MotionToggle from '../components/MotionToggle'
import { TriIcon } from '../components/Icons'
import { packages } from '../content/pricing'
import { site } from '../content/site'

const links = [
  { href: '/work', label: 'Work' },
  { href: '/#packages', label: 'Packages', count: packages.length },
  { href: '/#faq', label: 'FAQ' },
]

const edinburghTime = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date())

/** Live local time: the studio's clock in the corner. Client-only, so the prerendered HTML never goes stale. */
function Clock() {
  const [time, setTime] = useState<string>()
  useEffect(() => {
    const tick = () => setTime(edinburghTime())
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return (
    <span className="inline-flex items-center justify-end gap-1.5">
      <i aria-hidden className="size-[7px] rounded-full bg-accent" />
      {site.location.city}
      {time && <time> {time}</time>}
    </span>
  )
}

/**
 * The nav card top-left, the clock top-right. Past the first screen the card folds into a pill
 * (after sunday.ai): logo and a menu button. The button opens it back out into a full menu.
 */
export default function Nav() {
  const [min, setMin] = useState(false)
  const [open, setOpen] = useState(false)
  const burger = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let openedAt = 0
    const onScroll = () => {
      const y = window.scrollY
      setMin(y > 120)
      // Scrolling away (or back to the top, where the full card shows) closes the menu.
      setOpen((o) => {
        if (!o) openedAt = y
        return o && y > 120 && Math.abs(y - openedAt) < 80
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    menu.current?.querySelector('a')?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      burger.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const close = (e: React.MouseEvent) => {
    if ((e.target as Element).closest('a')) setOpen(false)
  }

  return (
    <>
      <div
        aria-hidden
        className={`nav-dim ${open ? 'is-on' : ''}`}
        onClick={() => setOpen(false)}
      />
      <header
        data-nav
        className="pointer-events-none fixed inset-x-4 top-4 z-50 flex items-start justify-center md:inset-x-5 md:top-5"
      >
        <div className={`navc ${min ? 'is-min' : ''} ${open ? 'is-open' : ''}`}>
          <div className="navc-top">
            <a href="/" className="navc-logo">
              <Logo sub="Event content creator" />
            </a>
            <span className="flex items-center gap-1.5">
              <MotionToggle />
              <ThemeToggle />
              <button
                ref={burger}
                type="button"
                className="navc-burger"
                aria-expanded={open}
                aria-controls="nav-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                tabIndex={min ? 0 : -1}
                onClick={() => setOpen((o) => !o)}
              >
                <i />
                <i />
              </button>
            </span>
          </div>

          {/* The full card's row: shown at the top of the page, folded away past it. */}
          <div className="navc-fold" data-show={!min} inert={min}>
            <div>
              <div className="flex items-center justify-between gap-4 pt-3.5">
                <nav aria-label="Main">
                  <ul className="flex gap-4">
                    {links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} className="lnk label inline-flex items-center py-1">
                          <span className="tri">
                            <TriIcon className="mr-[5px]" />
                          </span>
                          <Roll text={l.label} />
                          {l.count && (
                            <sup className="ml-0.5 text-[8px] text-accent-ink">
                              {String(l.count).padStart(2, '0')}
                            </sup>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <a href="/#book" className="bracket label">
                  <span className="b">[</span>
                  <span className="txt">Book a shoot</span>
                  <span aria-hidden className="cur" />
                  <span className="b">]</span>
                </a>
              </div>
            </div>
          </div>

          {/* The opened pill: big links, a window onto the work, the studio's details. */}
          <div className="navc-fold" data-show={open} inert={!open}>
            <div>
              <div id="nav-menu" ref={menu} className="navc-menu" onClick={close}>
                <nav aria-label="Menu">
                  <ul className="grid gap-1">
                    {[...links, { href: '/#book', label: 'Book a shoot' }].map((l, i) => (
                      <li key={l.href} style={{ '--i': i } as React.CSSProperties}>
                        <a href={l.href} className="lnk navc-big inline-flex items-center">
                          <span className="tri">
                            <TriIcon className="mr-2" />
                          </span>
                          <Roll text={l.label} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <a href="/work" className="navc-win" aria-label="The work, see all">
                  <Frame tone="t5" className="h-full">
                    <span className="cap label">
                      <span>The work</span>
                      <span>See all →</span>
                    </span>
                  </Frame>
                </a>
                <div className="label col-span-full flex flex-wrap justify-between gap-x-6 gap-y-1 opacity-70">
                  <span>{site.descriptor}</span>
                  <span>Weddings · Birthdays · Brands</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className={`label pointer-events-auto absolute top-1 left-0 hidden gap-1.5 transition-opacity duration-300 lg:grid ${open || min ? 'opacity-0' : ''}`}
        >
          <span>{site.descriptor.split(' · ')[0]}</span>
          <span className="text-mute">Weddings · Birthdays · Brands</span>
        </div>
        <div
          className={`label pointer-events-auto absolute top-1 right-0 hidden gap-1.5 text-right transition-opacity duration-300 lg:grid ${open || min ? 'opacity-0' : ''}`}
        >
          <Clock />
          <span className="text-mute">Local time</span>
        </div>
      </header>
    </>
  )
}
