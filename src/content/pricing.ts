// ⚠️ Owner-approved prices (Canva rate card). Source of truth: docs/CONTENT.md. Do not edit without the owner.

export type Package = {
  id: 'short-sweet' | 'essential' | 'standard' | 'premium'
  name: string
  price: number // GBP
  coverage: string
  coverageHours: number // upper bound, for the builder track
  videos: string
  length: string
  delivery: string
  for: string
  mostPopular?: true
}

export const packages: Package[] = [
  {
    id: 'short-sweet',
    name: 'Short & Sweet',
    price: 100,
    coverage: 'Up to 2 hours',
    coverageHours: 2,
    videos: '1 edited video',
    length: '30–60s',
    delivery: '2–3 days',
    for: 'Small moments or quick content',
  },
  {
    id: 'essential',
    name: 'The Essential',
    price: 180,
    coverage: 'Up to 4 hours',
    coverageHours: 4,
    videos: '2 edited videos',
    length: '30–90s',
    delivery: '3–4 days',
    for: 'Events, mini events',
  },
  {
    id: 'standard',
    name: 'The Standard',
    price: 250,
    coverage: 'Up to 4–5 hours',
    coverageHours: 5,
    videos: '3 edited videos',
    length: '30–90s',
    delivery: '4–5 days',
    for: 'Events, businesses & launches',
    mostPopular: true,
  },
  {
    id: 'premium',
    name: 'The Premium',
    price: 400,
    coverage: 'Up to 8 hours',
    coverageHours: 8,
    videos: '4–5 edited videos',
    length: '30–90s',
    delivery: '5–7 days',
    for: 'Full-day events & premium projects',
  },
]

export type AddOn = {
  id: 'extra-hour' | 'raw-footage' | 'extra-video' | 'travel'
  name: string
  price: number | null // null = POA, never priced
  perUnit?: true
}

export const addOns: AddOn[] = [
  { id: 'extra-hour', name: 'Additional hour', price: 40, perUnit: true },
  { id: 'raw-footage', name: 'Raw footage', price: 30 },
  { id: 'extra-video', name: 'Extra edited video', price: 30, perUnit: true },
  { id: 'travel', name: 'Travel (outside Edinburgh)', price: null },
]
