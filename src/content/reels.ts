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
