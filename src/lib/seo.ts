import { site } from '../content/site.ts'
import { packages } from '../content/pricing.ts'

// No domain is decided yet. Absolute URLs (canonical, og:url, sitemap) only appear once VITE_SITE_URL is set.
export const siteUrl = (import.meta.env?.VITE_SITE_URL ?? '').replace(/\/$/, '')
export const absolute = (path: string) => (siteUrl ? siteUrl + path : path)

/** LocalBusiness with one Offer per package, prices straight from pricing.ts. */
export function businessJsonLd() {
  const prices = packages.map((p) => p.price)
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: site.name,
    description: site.seo.description,
    ...(siteUrl && { url: siteUrl + '/', image: siteUrl + '/og/og.png' }),
    telephone: site.contact.phoneIntl,
    email: site.contact.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location.city,
      addressCountry: 'GB',
    },
    areaServed: site.location.city,
    priceRange: `£${Math.min(...prices)}–£${Math.max(...prices)}`,
    sameAs: [site.contact.instagram],
    makesOffer: packages.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: p.price,
      priceCurrency: 'GBP',
      description: `${p.coverage} coverage, ${p.videos} (${p.length}), delivered in ${p.delivery}.`,
      itemOffered: { '@type': 'Service', name: `${p.name} event content package` },
    })),
  }
}
