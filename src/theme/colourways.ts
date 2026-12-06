import { useEffect, useState } from 'react'

export const colourways = [
  { id: 'weddings', label: 'Weddings' },
  { id: 'birthdays', label: 'Birthdays' },
  { id: 'brands', label: 'Brands' },
] as const

export type Colourway = (typeof colourways)[number]['id']

/** Sets data-colourway on <html>; the CSS tokens and the html transition do the dye. */
export function useColourway(initial: Colourway = 'weddings') {
  const [colourway, setColourway] = useState<Colourway>(initial)

  useEffect(() => {
    document.documentElement.dataset.colourway = colourway
  }, [colourway])

  return { colourway, setColourway }
}
