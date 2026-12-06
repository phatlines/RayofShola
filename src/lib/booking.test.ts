import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bookingMessage, defaultSelection, quote, whatsappUrl } from './booking.ts'
import { packages } from '../content/pricing.ts'

test('prices match the rate card', () => {
  assert.deepEqual(
    packages.map((p) => [p.id, p.price]),
    [
      ['short-sweet', 100],
      ['essential', 180],
      ['standard', 250],
      ['premium', 400],
    ],
  )
})

test('quote adds numeric add-ons; travel stays POA', () => {
  const q = quote({
    ...defaultSelection,
    extraHours: 2,
    extraVideos: 1,
    rawFootage: true,
    travel: true,
  })
  assert.equal(q.total, 250 + 2 * 40 + 30 + 30)
  assert.equal(q.travelPoa, true)
})

test('negative counts never reduce the price', () => {
  assert.equal(quote({ ...defaultSelection, extraHours: -3 }).total, 250)
})

test('message and WhatsApp link carry the selection', () => {
  const msg = bookingMessage(
    { ...defaultSelection, packageId: 'premium', travel: true },
    { name: 'Ada', date: '2027-06-12', eventType: 'Wedding' },
  )
  assert.match(msg, /The Premium \(£400 \+ travel POA\)/)
  assert.match(msg, /Date: 2027-06-12 · Event: Wedding/)
  assert.ok(whatsappUrl(msg).startsWith('https://wa.me/447308486792?text=Hi%20Rayofshola'))
})
