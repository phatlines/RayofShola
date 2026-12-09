import { useState, type ButtonHTMLAttributes, type FormEvent } from 'react'
import { packages } from '../content/pricing'
import { site } from '../content/site'
import {
  addOnSummary,
  bookingMessage,
  mailtoUrl,
  quote,
  whatsappUrl,
  type EnquiryDetails,
  type Selection,
} from '../lib/booking'
import { MinusIcon, PlusIcon } from '../components/Icons'
import { Button } from '../components/Button'
import Dots from '../components/Dots'

type Props = { selection: Selection; onSelection: (s: Selection) => void }
type Errors = Partial<Record<'name' | 'date' | 'eventType' | 'contact', string>>
type Status = 'idle' | 'sending' | 'sent' | 'failed'

const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
const eventTypes = ['Wedding', 'Birthday', 'Party / celebration', 'Brand or business', 'Other']
const today = () => new Date().toISOString().slice(0, 10)

/** The stepper's number rolls: up from below on +, down from above on −. The old one leaves the other way. */
function Count({ value }: { value: number }) {
  const [prev, setPrev] = useState(value)
  const [last, setLast] = useState<{ v: number; dir: 'up' | 'down' } | null>(null)
  if (prev !== value) {
    setPrev(value)
    setLast({ v: prev, dir: value > prev ? 'up' : 'down' })
  }
  return (
    <span
      className={`count relative inline-grid overflow-hidden tabular-nums ${last ? `is-${last.dir}` : ''}`}
    >
      <span key={value} className="count-in">
        {value}
      </span>
      {last && (
        <span key={`${last.v}-${value}`} aria-hidden className="count-out absolute inset-0">
          {last.v}
        </span>
      )}
    </span>
  )
}

/**
 * Send pills: one pill each, the channel shows itself on hover. WhatsApp: a chat bubble pops in,
 * types, then reads ✓✓. Email: an envelope pops in, a letter drops in, the flap folds shut.
 */
function SendPill({
  kind,
  label,
  type = 'button',
  ...b
}: { kind: 'wa' | 'mail'; label: string } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...b}
      type={type}
      className={`send send-${kind} ${kind === 'wa' ? 'split-ink' : 'split-outline'}`}
    >
      <span className="send-badge" aria-hidden>
        {kind === 'wa' ? (
          <>
            <i />
            <i />
            <i />
            <svg viewBox="0 0 16 10" className="send-ticks">
              <path d="M1 5.5l2.5 2.5L8 3M6 7.5l.5.5L11 3" />
            </svg>
          </>
        ) : (
          <svg viewBox="0 0 30 22" className="send-env">
            <rect className="send-letter" x="7" y="4" width="16" height="12" rx="1" />
            <path className="send-flap" d="M3 3.5 15 12 27 3.5" />
          </svg>
        )}
      </span>
      <span className="send-lbl">{label}</span>
    </button>
  )
}

function Stepper({
  label,
  value,
  price,
  onChange,
}: {
  label: string
  value: number
  price: string
  onChange: (n: number) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-line py-4">
      <div>
        <p className="font-semibold">{label}</p>
        <p className="label mt-1 text-mute">{price}</p>
      </div>
      <div className="flex items-center gap-1" role="group" aria-label={label}>
        <button
          type="button"
          aria-label={`Remove one: ${label}`}
          disabled={value === 0}
          onClick={() => onChange(Math.max(0, value - 1))}
          className="grid size-11 place-items-center rounded-full border border-paper/40 transition-colors hover:border-paper hover:bg-paper hover:text-ink disabled:pointer-events-none disabled:opacity-35"
        >
          <MinusIcon />
        </button>
        <output aria-live="polite" className="w-8 text-center font-mono text-lg">
          <Count value={value} />
        </output>
        <button
          type="button"
          aria-label={`Add one: ${label}`}
          disabled={value >= 8}
          onClick={() => onChange(value + 1)}
          className="grid size-11 place-items-center rounded-full border border-paper/40 transition-colors hover:border-paper hover:bg-paper hover:text-ink disabled:pointer-events-none disabled:opacity-35"
        >
          <PlusIcon />
        </button>
      </div>
    </div>
  )
}

function Toggle({
  label,
  price,
  checked,
  onChange,
}: {
  label: string
  price: string
  checked: boolean
  onChange: (b: boolean) => void
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 border-t border-line py-4">
      <span>
        <span className="block font-semibold">{label}</span>
        <span className="label mt-1 block text-mute">{price}</span>
      </span>
      <span className="chk relative grid size-6 shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="size-6 cursor-pointer appearance-none rounded-[3px] border border-paper/60 checked:border-accent checked:bg-accent"
        />
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="pointer-events-none absolute inset-0 text-on-accent"
        >
          <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} />
        </svg>
      </span>
    </label>
  )
}

export default function Builder({ selection, onSelection }: Props) {
  const [details, setDetails] = useState<EnquiryDetails & { contact?: string }>({})
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const { pkg, total, travelPoa } = quote(selection)
  const extras = addOnSummary(selection)
  const set = (patch: Partial<Selection>) => onSelection({ ...selection, ...patch })
  const field = (k: keyof typeof details) => ({
    value: details[k] ?? '',
    onChange: (e: { target: { value: string } }) =>
      setDetails((d) => ({ ...d, [k]: e.target.value })),
    'aria-invalid': Boolean(errors[k as keyof Errors]) || undefined,
    'aria-describedby': errors[k as keyof Errors] ? `${k}-error` : undefined,
  })

  function validate(needContact: boolean): Errors {
    const e: Errors = {}
    if (!details.name?.trim()) e.name = 'Add your name so I know who to reply to.'
    if (!details.date) e.date = 'Pick the date of your event (a rough one is fine).'
    else if (details.date < today()) e.date = 'That date has passed. Pick an upcoming date.'
    if (!details.eventType) e.eventType = 'Choose what kind of event it is.'
    if (needContact && !details.contact?.trim())
      e.contact = 'Add a phone number or email so I can reply.'
    return e
  }

  function send(channel: 'whatsapp' | 'email' | 'form') {
    return (ev?: FormEvent) => {
      ev?.preventDefault()
      const e = validate(channel === 'form')
      setErrors(e)
      if (Object.keys(e).length) {
        document.getElementById(`${Object.keys(e)[0]}-input`)?.focus()
        return
      }
      const text = bookingMessage(selection, details)
      if (channel === 'whatsapp') window.open(whatsappUrl(text), '_blank', 'noopener')
      else if (channel === 'email') window.location.href = mailtoUrl(text)
      else if (endpoint) {
        setStatus('sending')
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...details,
            package: pkg.name,
            total,
            addOns: extras,
            message: text,
          }),
        })
          .then((r) => setStatus(r.ok ? 'sent' : 'failed'))
          .catch(() => setStatus('failed'))
      }
    }
  }

  const err = (k: keyof Errors) =>
    errors[k] && (
      <p id={`${k}-error`} className="mt-1.5 text-sm font-semibold text-error">
        {errors[k]}
      </p>
    )
  const input =
    'mt-1.5 w-full rounded-[3px] border border-(--field-ink)/25 bg-white px-3.5 py-3 text-(--field-ink) outline-none focus:border-(--field-ink) focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent-ink aria-invalid:border-error'

  return (
    <section id="book" aria-labelledby="book-title" className="scroll-mt-8 px-6 py-24 md:py-36">
      <div className="mx-auto grid max-w-[90rem] gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h2
            id="book-title"
            className="font-display text-[clamp(2.4rem,5.4vw,5.5rem)] leading-[0.92] font-extrabold tracking-[-0.03em] uppercase"
          >
            Build your booking
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
            Pick your coverage, add what you need, and send it straight to my WhatsApp or inbox. The
            price you see is the price you pay. Travel outside {site.location.city} is quoted
            separately.
          </p>

          <fieldset className="mt-10">
            <legend className="label text-mute">Coverage</legend>
            <div className="mt-4 grid gap-2">
              {packages.map((p) => (
                <label
                  key={p.id}
                  className="flex cursor-pointer items-center justify-between gap-4 rounded-[4px] border border-line bg-raise px-5 py-4 transition-colors hover:border-paper/50 has-checked:border-paper has-checked:bg-paper has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
                >
                  <input
                    type="radio"
                    name="package"
                    value={p.id}
                    checked={selection.packageId === p.id}
                    onChange={() => set({ packageId: p.id })}
                    className="sr-only"
                  />
                  <span>
                    <span className="block font-semibold">
                      {p.name}
                      {p.mostPopular && (
                        <span className="label ml-2 inline-block rounded-[2px] whitespace-nowrap bg-accent px-1.5 py-0.5 text-on-accent">
                          Most popular
                        </span>
                      )}
                    </span>
                    <span className="block text-sm opacity-70">
                      <Dots items={[p.coverage, p.videos, p.delivery]} />
                    </span>
                  </span>
                  <span className="font-display text-3xl font-extrabold tracking-[-0.02em]">
                    £{p.price}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-10">
            <legend className="label text-mute">Add-ons</legend>
            <div className="mt-2">
              <Stepper
                label="Extra hours"
                price="£40 per hour"
                value={selection.extraHours}
                onChange={(n) => set({ extraHours: n })}
              />
              <Stepper
                label="Extra edited videos"
                price="£30 each"
                value={selection.extraVideos}
                onChange={(n) => set({ extraVideos: n })}
              />
              <Toggle
                label="Raw footage"
                price="£30"
                checked={selection.rawFootage}
                onChange={(b) => set({ rawFootage: b })}
              />
              <Toggle
                label={`Travel outside ${site.location.city}`}
                price="Priced on request"
                checked={selection.travel}
                onChange={(b) => set({ travel: b })}
              />
            </div>
          </fieldset>
        </div>

        <form
          noValidate
          onSubmit={send(endpoint ? 'form' : 'whatsapp')}
          aria-labelledby="receipt-title"
          className="self-start rounded-[4px] bg-paper p-6 text-ink shadow-[0_24px_50px_-18px_rgb(0_0_0/0.7)] md:p-8 lg:sticky lg:top-36 lg:col-span-6"
        >
          <h3 id="receipt-title" className="label text-accent-ink">
            Your booking
          </h3>
          <div
            className="mt-4 flex items-end justify-between gap-4 border-b border-ink/20 pb-5"
            aria-live="polite"
          >
            <div>
              <p className="font-semibold">{pkg.name}</p>
              <p className="text-sm">
                <Dots items={[pkg.coverage, pkg.videos, `delivered in ${pkg.delivery}`]} />
              </p>
              {extras.length > 0 && (
                <p className="mt-1 text-sm">
                  <Dots items={extras} />
                </p>
              )}
            </div>
            <p className="text-right font-display text-6xl tabular-nums leading-none font-extrabold tracking-[-0.03em] md:text-7xl">
              £{total}
              {travelPoa && (
                <span className="block font-body text-sm font-semibold tracking-normal">
                  + travel POA
                </span>
              )}
            </p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name-input" className="font-semibold">
                Your name
              </label>
              <input id="name-input" autoComplete="name" className={input} {...field('name')} />
              {err('name')}
            </div>
            <div>
              <label htmlFor="date-input" className="font-semibold">
                Event date
              </label>
              <input id="date-input" type="date" className={input} {...field('date')} />
              {err('date')}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="eventType-input" className="font-semibold">
                Type of event
              </label>
              <select id="eventType-input" className={input} {...field('eventType')}>
                <option value="">Choose one</option>
                {eventTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              {err('eventType')}
            </div>
            {endpoint && (
              <div className="sm:col-span-2">
                <label htmlFor="contact-input" className="font-semibold">
                  Phone or email
                </label>
                <input
                  id="contact-input"
                  autoComplete="email"
                  className={input}
                  {...field('contact')}
                />
                {err('contact')}
              </div>
            )}
            <div className="sm:col-span-2">
              <label htmlFor="message-input" className="font-semibold">
                Anything else? <span className="font-normal">(optional)</span>
              </label>
              <textarea id="message-input" rows={3} className={input} {...field('message')} />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {endpoint ? (
              <Button
                type="submit"
                variant="ink"
                disabled={status === 'sending'}
                label={status === 'sending' ? 'Sending…' : 'Send enquiry'}
              />
            ) : (
              <SendPill type="submit" kind="wa" label="Send on WhatsApp" />
            )}
            <SendPill onClick={send('email')} kind="mail" label="Send by email" />
          </div>
          <p role="status" className="mt-4 text-sm font-semibold">
            {status === 'sent' && 'Sent. Thank you, I’ll be in touch soon.'}
            {status === 'failed' &&
              `That didn’t send. Try WhatsApp or email ${site.contact.email} instead.`}
          </p>
        </form>
      </div>
    </section>
  )
}
