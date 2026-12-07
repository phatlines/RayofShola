import { faq } from '../content/faq'
import { PlusIcon } from '../components/Icons'

export default function Faq() {
  const answered = faq.filter((f) => !f.todo)

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-8 px-6 py-24 md:py-36">
      <div className="mx-auto grid max-w-[90rem] gap-10 lg:grid-cols-12">
        <h2
          id="faq-title"
          className="font-display text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[0.92] font-extrabold tracking-[-0.03em] uppercase lg:col-span-4"
        >
          Good questions
        </h2>
        <div className="border-t border-line lg:col-span-8">
          {answered.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl font-semibold tracking-[-0.01em] transition-colors hover:text-accent md:text-2xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <PlusIcon
                  width={26}
                  height={26}
                  className="shrink-0 text-accent transition-transform duration-500 ease-drape group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[60ch] pb-7 text-lg leading-relaxed text-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
