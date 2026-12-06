import Shell from '../components/Shell'
import Seo from '../components/Seo'
import Work from '../sections/Work'
import { site } from '../content/site'

export default function WorkPage() {
  return (
    <>
      <Seo
        title={`Work: wedding, birthday and brand reels | ${site.name}`}
        description={`Reels, TikToks and Stories cut from weddings, birthdays and brand events in ${site.location.city}. Filter by event type.`}
        path="/work"
      />
      <Shell>
        <Work as="h1" />
      </Shell>
    </>
  )
}
