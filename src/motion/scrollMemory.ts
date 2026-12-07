import { useEffect } from 'react'
import { ScrollTrigger } from './gsap'
import { getLenis } from './lenis'

/**
 * Back, forward and reload return the visitor to where they were, not the hero.
 * Each history entry keeps its own scroll position in history.state; the browser's own
 * restoration loses it because the pins and Lenis rebuild the page after load.
 */
export function useScrollMemory() {
  useEffect(() => {
    let t = 0
    const save = () => history.replaceState({ ...history.state, y: Math.round(scrollY) }, '')
    const onScroll = () => {
      clearTimeout(t)
      t = window.setTimeout(save, 200) // debounced: browsers throttle rapid replaceState calls
    }
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('pagehide', save)

    const nav = performance.getEntriesByType('navigation')[0] as
      PerformanceNavigationTiming | undefined
    const y: unknown = history.state?.y
    let raf = 0
    if (typeof y === 'number' && (nav?.type === 'back_forward' || nav?.type === 'reload')) {
      void document.fonts.ready.then(() => {
        raf = requestAnimationFrame(() => {
          ScrollTrigger.refresh() // pin spacers in place before we measure the page
          const lenis = getLenis()
          if (lenis) lenis.scrollTo(y, { immediate: true, force: true })
          else scrollTo(0, y)
        })
      })
    }

    return () => {
      clearTimeout(t)
      cancelAnimationFrame(raf)
      removeEventListener('scroll', onScroll)
      removeEventListener('pagehide', save)
    }
  }, [])
}
