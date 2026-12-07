// TODO(asset): fill from the owner's real footage. Encode with scripts/encode.sh; files land in public/media/reels/.
export type Reel = {
  slug: string
  title: string
  category: 'wedding' | 'birthday' | 'event' | 'brand'
  description: string // shown to screen readers; describe what happens in the clip
  poster: string // /media/reels/<slug>.jpg
  mp4: string // /media/reels/<slug>.mp4
  webm: string // /media/reels/<slug>.webm
}

export const reels: Reel[] = []

// TODO(asset): labelled placeholders hold the layout until real reels are encoded. Never shown as real work.
export const placeholders: { title: string; category: Reel['category'] }[] = [
  { title: 'Wedding entrance', category: 'wedding' },
  { title: '30th birthday', category: 'birthday' },
  { title: 'Brand launch night', category: 'brand' },
  { title: 'Guests on the dance floor', category: 'event' },
  { title: 'Getting ready', category: 'wedding' },
  { title: 'Product in hand', category: 'brand' },
]

/** Real reels when there are any, otherwise the placeholders. */
export const reelSlots = (): { reel?: Reel; title: string; category: Reel['category'] }[] =>
  reels.length
    ? reels.map((r) => ({ reel: r, title: r.title, category: r.category }))
    : placeholders
