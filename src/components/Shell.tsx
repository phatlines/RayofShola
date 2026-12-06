import type { ReactNode } from 'react'
import Nav from '../sections/Nav'
import Closing from '../sections/Closing'

/** Skip link, nav, main and footer: the frame every page shares. */
export default function Shell({ children, fold }: { children: ReactNode; fold?: boolean }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-paper px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <div className="lace-ground">
        <Nav />
        <main id="main">{children}</main>
        {!fold && <Closing />}
      </div>
      {fold && <Closing fold />}
    </>
  )
}
