import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap'

let instance: Lenis | undefined
/** The app's one Lenis instance (undefined during SSR and for reduced motion). */
export const getLenis = () => instance

/** One Lenis instance for the app, driven by gsap.ticker. Skipped entirely for reduced motion. */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({ lerp: 0.09 })
    const raf = (time: number) => lenis.raf(time * 1000)
    instance = lenis
    // The intro holds the page still; Hero starts Lenis when it ends.
    if (document.documentElement.classList.contains('intro-on')) lenis.stop()

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // In-page links glide through Lenis instead of jumping.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return
      const url = new URL(a.href)
      if (url.pathname !== location.pathname || !url.hash) return
      const target = document.querySelector(decodeURIComponent(url.hash))
      if (!target) return
      e.preventDefault()
      history.pushState(null, '', url.hash)
      const el = target as HTMLElement
      lenis.scrollTo(el, { duration: 1.6 })
      // Keep keyboard order in step with what the visitor now sees.
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
      el.focus({ preventScroll: true })
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(raf)
      lenis.destroy()
      instance = undefined
    }
  }, [])
}
