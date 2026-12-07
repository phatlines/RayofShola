import { useEffect } from 'react'
import { prefersReducedMotion } from './gsap'

/** Where the glint sits at rest: up and right, as in the wordmark. */
export const GLINT_REST = 'translate(18px, -18px)'

/** Every glint marked `data-eye` (the logo's o's, the footer's) turns its glint toward the pointer, like eyes. */
export function useEyes() {
  useEffect(() => {
    if (prefersReducedMotion() || !matchMedia('(pointer: fine)').matches) return
    let raf = 0
    let x = 0
    let y = 0
    const look = () => {
      raf = 0
      document.querySelectorAll<SVGGElement>('[data-eye]').forEach((eye) => {
        const r = eye.getBoundingClientRect()
        const pupil = eye.querySelector<SVGElement>('[data-pupil]')
        if (!r.width || !pupil) return
        const dx = x - (r.left + r.width / 2)
        const dy = y - (r.top + r.height / 2)
        const d = Math.hypot(dx, dy) || 1
        const k = 26 * Math.min(1, d / 40) // pointer on the eye: the glint centres
        pupil.style.transform = `translate(${(dx / d) * k}px, ${(dy / d) * k}px)`
      })
    }
    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      raf ||= requestAnimationFrame(look)
    }
    const rest = () =>
      document
        .querySelectorAll<SVGElement>('[data-eye] [data-pupil]')
        .forEach((p) => (p.style.transform = GLINT_REST))
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', rest)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', rest)
    }
  }, [])
}
