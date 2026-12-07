import Shell from '../components/Shell'
import Seo from '../components/Seo'
import { ButtonLink } from '../components/Button'
import { site } from '../content/site'

export default function NotFound() {
  return (
    <>
      <Seo
        title={`Page not found | ${site.name}`}
        description={site.seo.description}
        path="/404"
        noindex
      />
      <Shell>
        <section className="mx-auto grid min-h-[80svh] max-w-[90rem] content-center gap-8 px-6 pt-44 pb-24">
          <h1 className="font-display text-[clamp(3rem,9vw,9rem)] leading-[0.86] font-extrabold tracking-[-0.03em] uppercase">
            Missed this <span className="text-accent">moment</span>
          </h1>
          <p className="max-w-xl text-lg text-soft">
            That page isn’t here. The packages and the booking form are.
          </p>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href="/" label="Back to the party" />
            <ButtonLink href="/#packages" label="See packages" variant="ghost" />
          </div>
        </section>
      </Shell>
    </>
  )
}
