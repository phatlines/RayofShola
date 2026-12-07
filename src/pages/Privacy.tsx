import Shell from '../components/Shell'
import Seo from '../components/Seo'
import { site } from '../content/site'

const endpoint = import.meta.env.VITE_FORM_ENDPOINT

// Copy mirrors docs/CONTENT.md › Privacy. Facts only: what this site does today.
// TODO(content): owner to confirm retention period and, if a form service is added, name it here.
export default function Privacy() {
  const { contact } = site
  return (
    <>
      <Seo
        title={`Privacy | ${site.name}`}
        description={`How ${site.name} handles the details you share when you enquire about a shoot.`}
        path="/privacy"
      />
      <Shell>
        <article className="mx-auto max-w-3xl px-6 pt-44 pb-24 md:pt-52">
          <h1 className="font-display text-[clamp(3rem,8vw,6rem)] leading-[0.88] font-extrabold tracking-[-0.03em] uppercase">
            Privacy
          </h1>
          <div className="mt-10 grid gap-8 text-lg leading-relaxed text-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-paper [&_a]:text-paper [&_a]:underline [&_a]:decoration-accent [&_a]:decoration-2">
            <p>
              This site is run by {site.name}, a content creator based in {site.location.city}. It
              only asks for details when you choose to enquire about a shoot.
            </p>
            <section>
              <h2>What you share</h2>
              <p className="mt-3">
                Your name, event date, event type, an optional message
                {endpoint ? ', and the email or phone number you want me to reply to' : ''}, plus the
                package and extras you picked.
              </p>
            </section>
            <section>
              <h2>Where it goes</h2>
              <p className="mt-3">
                {endpoint
                  ? 'The form sends your enquiry straight to me through a form service. '
                  : 'The form does not store anything. It opens WhatsApp or your email app with the message filled in, and nothing is sent until you press send there. '}
                From then on, WhatsApp or email handles it under their own privacy terms.
              </p>
            </section>
            <section>
              <h2>What I use it for</h2>
              <p className="mt-3">
                To reply, check my availability, quote and plan your shoot.
              </p>
            </section>
            <section>
              <h2>Cookies and tracking</h2>
              <p className="mt-3">
                None. The site has no analytics, ads or tracking cookies, and its fonts are hosted
                here.
              </p>
            </section>
            <section>
              <h2>Your details, your call</h2>
              <p className="mt-3">
                Ask any time to see, correct or delete what you've sent me:{' '}
                <a href={`mailto:${contact.email}`}>{contact.email}</a>.
              </p>
            </section>
          </div>
        </article>
      </Shell>
    </>
  )
}
