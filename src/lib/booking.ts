// Builder maths + prefilled WhatsApp/email messages. Pure, so it's tested with `npm test`.
import { addOns, packages, type Package } from '../content/pricing.ts'
import { site } from '../content/site.ts'

export type Selection = {
  packageId: Package['id']
  extraHours: number
  extraVideos: number
  rawFootage: boolean
  travel: boolean // outside Edinburgh: POA, never priced
}

export type EnquiryDetails = {
  name?: string
  date?: string
  eventType?: string
  message?: string
}

export const defaultSelection: Selection = {
  packageId: 'standard',
  extraHours: 0,
  extraVideos: 0,
  rawFootage: false,
  travel: false,
}

const priceOf = (id: (typeof addOns)[number]['id']) => addOns.find((a) => a.id === id)?.price ?? 0

export function packageById(id: Package['id']): Package {
  const pkg = packages.find((p) => p.id === id)
  if (!pkg) throw new Error(`Unknown package: ${id}`)
  return pkg
}

export function quote(sel: Selection) {
  const pkg = packageById(sel.packageId)
  const total =
    pkg.price +
    Math.max(0, sel.extraHours) * priceOf('extra-hour') +
    Math.max(0, sel.extraVideos) * priceOf('extra-video') +
    (sel.rawFootage ? priceOf('raw-footage') : 0)
  return { pkg, total, travelPoa: sel.travel }
}

export function addOnSummary(sel: Selection): string[] {
  const out: string[] = []
  if (sel.extraHours > 0) out.push(`+${sel.extraHours} hour${sel.extraHours > 1 ? 's' : ''}`)
  if (sel.extraVideos > 0)
    out.push(`+${sel.extraVideos} edited video${sel.extraVideos > 1 ? 's' : ''}`)
  if (sel.rawFootage) out.push('Raw footage')
  if (sel.travel) out.push('Travel outside Edinburgh (POA)')
  return out
}

export function bookingMessage(sel: Selection, d: EnquiryDetails = {}): string {
  const { pkg, total, travelPoa } = quote(sel)
  const extras = addOnSummary(sel)
  return [
    `Hi Rayofshola! I'd like to book ${pkg.name} (£${total}${travelPoa ? ' + travel POA' : ''}).`,
    d.date || d.eventType ? `Date: ${d.date || 'TBC'} · Event: ${d.eventType || 'TBC'}` : null,
    extras.length ? `Add-ons: ${extras.join(', ')}` : null,
    d.name ? `Name: ${d.name}` : null,
    d.message?.trim() || null,
  ]
    .filter(Boolean)
    .join('\n')
}

export const whatsappUrl = (text: string) =>
  `${site.contact.whatsapp}?text=${encodeURIComponent(text)}`

export const mailtoUrl = (text: string, subject = 'Booking enquiry') =>
  `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
