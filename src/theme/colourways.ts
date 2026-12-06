import { useState } from 'react'
import { flushSync } from 'react-dom'

export const colourways = [
  { id: 'weddings', label: 'Weddings' },
  { id: 'birthdays', label: 'Birthdays' },
  { id: 'brands', label: 'Brands' },
] as const

export type Colourway = (typeof colourways)[number]['id']
export type DyeOrigin = { x: number; y: number }

/**
 * The colourway lives on <html data-colourway> (`:root` defaults to weddings); CSS tokens do the rest.
 * Switching spreads the new dye out from where the visitor clicked (View Transitions),
 * falls back to a plain colour fade, and is instant for reduced motion.
 */
export function useColourway(initial: Colourway = 'weddings') {
  const [colourway, setColourway] = useState<Colourway>(initial)

  function switchTo(next: Colourway, origin?: DyeOrigin) {
    if (next === colourway) return
    const html = document.documentElement
    const apply = () => {
      html.dataset.colourway = next
      flushSync(() => setColourway(next))
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!reduced && document.startViewTransition) {
      html.style.setProperty('--dye-x', `${origin?.x ?? window.innerWidth / 2}px`)
      html.style.setProperty('--dye-y', `${origin?.y ?? window.innerHeight / 2}px`)
      delete html.dataset.dye
      document.startViewTransition(apply)
    } else {
      if (!reduced) html.dataset.dye = ''
      apply()
    }
  }

  return { colourway, setColourway: switchTo }
}
