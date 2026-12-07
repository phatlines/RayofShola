/**
 * "Pause motion" (WCAG 2.2.2): one switch for everything that loops on its own, i.e. the hero
 * film strip, the placeholder light, the grain and the reel videos. It lives on <html data-motion>,
 * and the choice is saved and applied before first paint by the inline script in index.html.
 */
const html = () => document.documentElement

export const isPaused = () => html().dataset.motion === 'paused'

export function subscribePause(cb: () => void) {
  const mo = new MutationObserver(cb)
  mo.observe(html(), { attributes: true, attributeFilter: ['data-motion'] })
  return () => mo.disconnect()
}

export function setPaused(paused: boolean) {
  if (paused) html().dataset.motion = 'paused'
  else delete html().dataset.motion
  try {
    localStorage.setItem('ros-motion', paused ? 'paused' : 'on')
  } catch {
    /* private mode: the choice lasts for this page only */
  }
}
