import { useEffect, useRef, useState } from 'react'
import { site } from '../content/site'
import { InstagramIcon, MailIcon, WhatsAppIcon } from './Icons'

/** Appears once the hero is out of view: the booking options are always one tap away. */
export default function StickyCTA() {
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const hero = document.getElementById('hero-title')
    const book = document.getElementById('book')
    if (!hero) return
    let heroOut = false
    let bookIn = false
    const update = () => setVisible(heroOut && !bookIn)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroOut = !e.isIntersecting && e.boundingClientRect.top < 0
        if (e.target === book) bookIn = e.isIntersecting
      }
      update()
    })
    io.observe(hero)
    if (book) io.observe(book)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent | MouseEvent) => {
      if (
        e instanceof KeyboardEvent ? e.key === 'Escape' : !wrap.current?.contains(e.target as Node)
      )
        setOpen(false)
    }
    document.addEventListener('keydown', close)
    document.addEventListener('click', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('click', close)
    }
  }, [open])

  const items = [
    { href: `${site.contact.whatsapp}`, label: 'WhatsApp', Icon: WhatsAppIcon },
    { href: `mailto:${site.contact.email}`, label: 'Email', Icon: MailIcon },
    { href: site.contact.instagram, label: 'Instagram', Icon: InstagramIcon },
  ]

  return (
    <div
      ref={wrap}
      className={`fixed right-4 bottom-4 left-4 z-40 transition-[opacity,translate] duration-500 ease-drape md:left-auto ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
      inert={!visible}
    >
      {open && (
        <ul
          id="sticky-options"
          className="mb-2 overflow-hidden rounded-md bg-paper text-ink shadow-[0_18px_40px_-12px_rgb(0_0_0/0.5)]"
        >
          {items.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener"
                className="flex items-center gap-3 px-5 py-3.5 font-semibold hover:bg-ink/10"
              >
                <Icon /> {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="block px-5 py-3.5 font-semibold underline hover:bg-ink/10"
            >
              Build your package
            </a>
          </li>
        </ul>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="sticky-options"
        onClick={() => setOpen((o) => !o)}
        className="w-full rounded-full bg-ink px-7 py-4 text-lg font-semibold text-paper shadow-[0_14px_32px_-10px_rgb(0_0_0/0.55)] md:w-auto"
      >
        Book a shoot
      </button>
    </div>
  )
}
