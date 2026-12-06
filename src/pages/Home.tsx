import { useState } from 'react'
import { useColourway } from '../theme/colourways'
import { defaultSelection, type Selection } from '../lib/booking'
import Hero from '../sections/Hero'
import Work from '../sections/Work'
import Why from '../sections/Why'
import Packages from '../sections/Packages'
import Builder from '../sections/Builder'
import Process from '../sections/Process'
import Proof from '../sections/Proof'
import Faq from '../sections/Faq'
import Shell from '../components/Shell'
import StickyCTA from '../components/StickyCTA'
import Seo from '../components/Seo'
import { site } from '../content/site'
import { businessJsonLd } from '../lib/seo'

export default function Home() {
  const { colourway, setColourway } = useColourway()
  const [selection, setSelection] = useState<Selection>(defaultSelection)

  return (
    <>
      <Seo
        title={site.seo.title}
        description={site.seo.description}
        path="/"
        jsonLd={businessJsonLd()}
      />
      <Shell fold>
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
      </Shell>
      <StickyCTA />
    </>
  )
}
