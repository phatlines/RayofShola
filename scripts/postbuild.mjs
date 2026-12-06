// After the static build: (1) put <meta charset> first in every page (the injected meta tags push it
// past the first 1024 bytes), (2) write sitemap.xml + robots.txt once a domain is set in VITE_SITE_URL.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'

const CHARSET = /\s*<meta charset="UTF-8">/i
for (const f of readdirSync('dist').filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(`dist/${f}`, 'utf8')
  if (!CHARSET.test(html)) continue
  writeFileSync(`dist/${f}`, html.replace(CHARSET, '').replace('<head>', '<head><meta charset="UTF-8">'))
}

const env = existsSync('.env') ? readFileSync('.env', 'utf8') : ''
const fromFile = env.match(/^VITE_SITE_URL=(.*)$/m)?.[1]?.trim()
const site = (process.env.VITE_SITE_URL || fromFile || '').replace(/\/$/, '')
const paths = ['/', '/work', '/privacy']

if (!site) {
  console.warn('sitemap: VITE_SITE_URL is not set, skipping sitemap.xml')
  process.exit(0)
}
const urls = paths.map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n')
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
console.log(`sitemap: wrote ${paths.length} URLs for ${site}`)
