import { useRef } from 'react'
import { gsap, useGSAP } from '../motion/gsap'
import { ButtonLink, CallLink } from '../components/Button'
import Frame from '../components/Frame'
import Roll from '../components/Roll'
import { InstagramIcon, MailIcon, WhatsAppIcon } from '../components/Icons'
import { reels } from '../content/reels'
import { site } from '../content/site'

/** "Let's create" with the footage showing through the letters, then every way to get in touch. */
export default function Closing() {
  const root = useRef<HTMLElement>(null)
  const { contact } = site

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        // A block wipes across each line, the line appears under it, the block slides off.
        // Hidden lines are drawn in the ground colour: under the darken blend they vanish without fading the mask.
        const q = gsap.utils.selector(root)
        const lines = q('.big .ln')
        gsap.set(lines, { color: 'var(--ground)' })
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.knock', start: 'top 75%' } })
        q('.rl-bar').forEach((bar, i) => {
          const blocks = bar.querySelectorAll('i')
          const at = i * 0.14
          tl.fromTo(
            blocks,
            { scaleX: 0, transformOrigin: '0% 50%' },
            { scaleX: 1, duration: 0.55, ease: 'expo.inOut', stagger: 0.07 },
            at,
          )
            .set(lines[i] ?? [], { clearProps: 'color' }, at + 0.62)
            .set(blocks, { transformOrigin: '100% 50%' }, at + 0.62)
            .to(blocks, { scaleX: 0, duration: 0.65, ease: 'expo.inOut', stagger: 0.07 }, at + 0.62)
        })
      })
    },
    { scope: root },
  )

  const contacts = [
    { href: contact.instagram, label: 'Instagram', icon: <InstagramIcon />, external: true },
    { href: contact.whatsapp, label: 'WhatsApp', icon: <WhatsAppIcon />, external: true },
    { href: `mailto:${contact.email}`, label: 'Email', icon: <MailIcon /> },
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
            <span className="ln block">Let's</span>
            <span className="ln block">create</span>
          </span>
          <span className="sr-only">Let's create</span>
        </p>
        {[0, 1].map((i) => (
          <span key={i} aria-hidden className="rl-bar" style={{ top: `${i * 50}%` }}>
            <i />
            <i />
          </span>
        ))}
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="/#book" label="Book a shoot" />
          <CallLink
            href={contact.whatsapp}
            target="_blank"
            rel="noopener"
            label="Book a call"
            aria-label="Book a call on WhatsApp"
          />
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {contacts.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener' } : {})}
                className="lnk inline-flex items-center gap-2 text-[15px]"
              >
                <span className="text-mute">{c.icon}</span>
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
