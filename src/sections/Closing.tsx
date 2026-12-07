import { useRef } from 'react'
import { gsap, useGSAP } from '../motion/gsap'
import { ButtonLink } from '../components/Button'
import Frame from '../components/Frame'
import Roll from '../components/Roll'
import { TriIcon } from '../components/Icons'
import { reels } from '../content/reels'
import { site } from '../content/site'

/** "Let's create" with the footage showing through the letters, then every way to get in touch. */
export default function Closing() {
  const root = useRef<HTMLElement>(null)
  const { contact } = site

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.big', {
          yPercent: 30,
          autoAlpha: 0,
          ease: 'expo.out',
          duration: 1.4,
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        })
      })
    },
    { scope: root },
  )

  const contacts = [
    { href: `mailto:${contact.email}`, label: contact.email },
    { href: contact.instagram, label: contact.instagramHandle, external: true },
    { href: contact.whatsapp, label: contact.phoneDisplay, external: true },
  ]

  return (
    <footer
      ref={root}
      className="grid min-h-svh grid-cols-[minmax(0,1fr)] content-center gap-10 px-6 pt-36 pb-8"
    >
      <div className="knock">
        <Frame reel={reels[1]} tone="t1" />
        <p className="big">
          <span aria-hidden>
            Let's
            <br />
            create
          </span>
          <span className="sr-only">Let's create</span>
        </p>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="/#book" label="Book a shoot" />
          <ButtonLink
            href={contact.whatsapp}
            target="_blank"
            rel="noopener"
            label="WhatsApp me"
            variant="ghost"
          />
        </div>
        <ul className="grid gap-2">
          {contacts.map((c) => (
            <li key={c.href}>
              <a
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener' } : {})}
                className="lnk inline-flex items-center font-mono text-[15px]"
              >
                <span className="tri">
                  <TriIcon className="mr-[6px]" />
                </span>
                <Roll text={c.label} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="label flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line pt-4 text-mute">
        <span>
          © {new Date().getFullYear()} {site.name} · {site.descriptor}
        </span>
        <span className="flex gap-4">
          <a href="/work" className="hover:text-paper">
            Work
          </a>
          <a href="/privacy" className="hover:text-paper">
            Privacy
          </a>
          <span>{site.signOff}</span>
        </span>
      </div>
    </footer>
  )
}
