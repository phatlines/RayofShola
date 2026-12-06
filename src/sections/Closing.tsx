import { site } from '../content/site'
import Fold from '../components/Fold'
import Logo from '../components/Logo'
import { InstagramIcon, MailIcon, WhatsAppIcon } from '../components/Icons'

/** `fold`: the section above is another colour, so draw the gele edge and own the lace. Otherwise it sits inside the page's lace. */
export default function Closing({ fold = false }: { fold?: boolean }) {
  const { contact } = site

  return (
    <footer
      className={`relative pt-20 pb-28 md:pt-32 md:pb-16 ${fold ? 'lace-ground bg-ground' : ''}`}
    >
      {fold && <Fold className="text-ground" flip />}
      <div className="mx-auto max-w-[90rem] px-5 md:px-10">
        <p className="max-w-5xl font-display text-[clamp(2.5rem,6vw,6rem)] leading-[0.92] font-black tracking-[-0.035em] uppercase">
          Don't just host the moment. <span className="text-lace">Create content from it.</span>
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="/#book"
            className="rounded-full bg-ink px-7 py-4 text-lg font-semibold text-paper transition-transform hover:-translate-y-0.5"
          >
            Book a shoot
          </a>
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-paper px-7 py-4 text-lg font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon /> {contact.phoneDisplay}
          </a>
        </div>

        <div className="mt-24 grid gap-10 border-t-2 border-paper/30 pt-10 md:grid-cols-3">
          <div>
            <Logo className="text-5xl" />
            <p className="mt-3">{site.descriptor}</p>
          </div>
          <ul className="grid gap-3 text-lg">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2.5 hover:underline"
              >
                <MailIcon /> {contact.email}
              </a>
            </li>
            <li>
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2.5 hover:underline"
              >
                <InstagramIcon /> {contact.instagramHandle}
              </a>
            </li>
            <li>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2.5 hover:underline"
              >
                <WhatsAppIcon /> {contact.phoneDisplay}
              </a>
            </li>
          </ul>
          <div className="md:text-right">
            <p className="font-semibold">{site.signOff}</p>
            <p className="mt-2 text-sm opacity-85">
              © {new Date().getFullYear()} {site.name} · {site.location.city}
            </p>
            <p className="mt-2 flex gap-4 text-sm md:justify-end">
              <a href="/work" className="underline hover:decoration-lace">
                Work
              </a>
              <a href="/privacy" className="underline hover:decoration-lace">
                Privacy
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
