import { useEffect, useState } from 'react'
import Logo from '../components/Logo'
import Roll from '../components/Roll'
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
      {time && <time aria-label={`Local time ${time}`}> {time}</time>}
    </span>
  )
}

/** The nav card (references: the compact card top-left) plus the clock top-right. */
export default function Nav() {
  return (
    <header
      data-nav
      className="pointer-events-none fixed inset-x-4 top-4 z-50 flex items-start justify-between md:inset-x-5 md:top-5"
    >
      <div className="pointer-events-auto grid w-[min(26rem,100%)] gap-3.5 rounded-[4px] bg-paper px-3.5 py-3 text-ink shadow-[0_12px_30px_-14px_rgb(0_0_0/0.6)]">
        <a href="/" aria-label={`${site.name} home`} className="justify-self-start">
          <Logo sub="Event content creator" />
        </a>
        <div className="flex items-center justify-between gap-4">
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
      <div className="label pointer-events-auto hidden gap-1.5 text-right md:grid">
        <Clock />
        <span className="text-mute">Weddings · Birthdays · Brands</span>
      </div>
    </header>
  )
}
