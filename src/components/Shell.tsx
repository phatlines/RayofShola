import type { ReactNode } from 'react'
import Nav from '../sections/Nav'
import Closing from '../sections/Closing'
import { useEyes } from '../motion/eyes'

/** Skip link, nav, main, footer and film grain: the frame every page shares. */
export default function Shell({ children }: { children: ReactNode }) {
  useEyes()
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-paper px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">{children}</main>
      <Closing />
      <div className="grain" aria-hidden />
    </>
  )
}
