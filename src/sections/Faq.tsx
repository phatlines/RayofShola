import { faq } from '../content/faq'
import Fold from '../components/Fold'
import { PlusIcon } from '../components/Icons'

export default function Faq() {
  const answered = faq.filter((f) => !f.todo)

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative scroll-mt-8 bg-ink py-20 text-paper md:py-28"
    >
      <Fold className="text-ink" />
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 md:px-10 lg:grid-cols-12">
        <h2
          id="faq-title"
          className="font-display text-[clamp(2.25rem,3.6vw,3.75rem)] leading-[0.95] font-black tracking-[-0.03em] uppercase lg:col-span-4"
        >
          Good questions
        </h2>
        <div className="border-t-2 border-paper/30 lg:col-span-8">
          {answered.map((f) => (
            <details key={f.q} className="group border-b-2 border-paper/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-semibold md:text-2xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <PlusIcon
                  width={28}
                  height={28}
                  className="shrink-0 text-lace transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[60ch] pb-7 text-lg leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
