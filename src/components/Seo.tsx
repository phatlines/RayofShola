import { Head } from 'vite-react-ssg'
import { site } from '../content/site'
import { absolute, siteUrl } from '../lib/seo'

type Props = {
  title: string
  description: string
  path: string
  noindex?: boolean
  jsonLd?: object
}

export default function Seo({ title, description, path, noindex, jsonLd }: Props) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {siteUrl && <link rel="canonical" href={absolute(path)} />}
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {siteUrl && <meta property="og:url" content={absolute(path)} />}
      <meta property="og:image" content={absolute('/og/og.png')} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${site.name}: ${site.descriptor}`} />
      <meta name="twitter:card" content="summary_large_image" />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Head>
  )
}
