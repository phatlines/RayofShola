import { useSyncExternalStore } from 'react'
import { gsap, prefersReducedMotion } from '../motion/gsap'

const html = () => document.documentElement
const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb)
  mo.observe(html(), { attributes: true, attributeFilter: ['data-theme'] })
  return () => mo.disconnect()
}
const isLight = () => html().dataset.theme === 'light'

// Page colours per mode: the pixels are painted in the colour being switched to.
const GROUND = { light: '#f3efe8', dark: '#0a0908' }

function apply(light: boolean) {
  if (light) html().dataset.theme = 'light'
  else delete html().dataset.theme
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', light ? GROUND.light : GROUND.dark)
  try {
    localStorage.setItem('ros-theme', light ? 'light' : 'dark')
  } catch {
    /* private mode: the choice lasts for this page only */
  }
}

let busy = false

/** Pixel reveal (the reel-hover blocks, full screen): blocks of the new page colour cover, the theme swaps, they clear. */
function switchTheme() {
  const light = !isLight()
  if (busy) return
  if (prefersReducedMotion()) return apply(light)
  busy = true
  const size = Math.max(window.innerWidth / (window.innerWidth < 768 ? 8 : 16), 48)
  const cols = Math.ceil(window.innerWidth / size)
  const rows = Math.ceil(window.innerHeight / size)
  const grid = document.createElement('div')
  grid.className = 'theme-px'
  grid.setAttribute('aria-hidden', 'true')
  grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`
  grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`
  for (let i = 0; i < cols * rows; i++) {
    const c = document.createElement('i')
    c.style.background = light ? GROUND.light : GROUND.dark
    grid.append(c)
  }
  document.body.append(grid)
  const cells = grid.children
  gsap
    .timeline({
      onComplete: () => {
        grid.remove()
        busy = false
      },
    })
    .to(cells, { opacity: 1, duration: 0.001, stagger: { amount: 0.4, from: 'random' } })
    .add(() => apply(light))
    .to(cells, { opacity: 0, duration: 0.001, stagger: { amount: 0.45, from: 'random' } }, '+=0.05')
}

/** Sun ↔ moon: the moon's shadow slides across the disc and the rays draw in. */
export default function ThemeToggle({ className = '' }: { className?: string }) {
  const light = useSyncExternalStore(subscribe, isLight, () => false)
  return (
    <button
      type="button"
      className={`theme-btn ${className}`}
      aria-label="Light mode"
      aria-pressed={light}
      onClick={switchTheme}
    >
      <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden>
        <mask id="moon-cut">
          <rect width="24" height="24" fill="#fff" />
          <circle className="theme-cut" cx="17" cy="7" r="6" fill="#000" />
        </mask>
        <circle
          className="theme-disc"
          cx="12"
          cy="12"
          r="6"
          fill="currentColor"
          mask="url(#moon-cut)"
        />
        <g className="theme-rays" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <path key={a} d="M12 2.5v2" transform={`rotate(${a} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  )
}
