import { useState } from 'react'
import { useColourway } from '../theme/colourways'
import { defaultSelection, type Selection } from '../lib/booking'
import Nav from '../sections/Nav'
import Hero from '../sections/Hero'
import Work from '../sections/Work'
import Why from '../sections/Why'
import Packages from '../sections/Packages'
import Builder from '../sections/Builder'
import Process from '../sections/Process'
import Proof from '../sections/Proof'
import Faq from '../sections/Faq'
import Closing from '../sections/Closing'
import StickyCTA from '../components/StickyCTA'

export default function Home() {
  const { colourway, setColourway } = useColourway()
  const [selection, setSelection] = useState<Selection>(defaultSelection)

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
        <main id="main">
          <Hero
            colourway={colourway}
            onColourway={setColourway}
            selection={selection}
            onSelection={setSelection}
          />
          <Work />
          <Why />
          <Packages onChoose={(id) => setSelection((s) => ({ ...s, packageId: id }))} />
          <Builder selection={selection} onSelection={setSelection} />
          <Process />
          <Proof />
          <Faq />
        </main>
      </div>
      <Closing />
      <StickyCTA />
    </>
  )
}
