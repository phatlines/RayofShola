import { Outlet } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { site } from '../content/site'
import { useSmoothScroll } from '../motion/lenis'

export default function Layout() {
  useSmoothScroll()

  return (
    <>
      <Head>
        <title>{site.seo.title}</title>
        <meta name="description" content={site.seo.description} />
      </Head>
      <Outlet />
    </>
  )
}
