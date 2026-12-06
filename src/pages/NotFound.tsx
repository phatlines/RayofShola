import Shell from '../components/Shell'
import Seo from '../components/Seo'
import { site } from '../content/site'

export default function NotFound() {
  return (
    <>
      <Seo title={`Page not found | ${site.name}`} description={site.seo.description} path="/404" noindex />
      <Shell>
        <section className="mx-auto grid min-h-[60dvh] max-w-[90rem] content-center gap-8 px-5 py-24 md:px-10">
          <h1 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.92] font-black tracking-[-0.035em] uppercase">
            Missed this moment
          </h1>
          <p className="max-w-xl text-lg">That page isn't here. The packages and the booking form are.</p>
          <div className="flex flex-wrap gap-3">
            <a href="/" className="rounded-full bg-ink px-7 py-4 text-lg font-semibold text-paper">
              Back to the party
            </a>
            <a href="/#packages" className="rounded-full bg-paper px-7 py-4 text-lg font-semibold text-ink">
              See packages
            </a>
          </div>
        </section>
      </Shell>
    </>
  )
}
