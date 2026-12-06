# Architecture

## Stack (approved; adding anything else needs owner OK)

| Need            | Choice                                                                                                                       |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Build           | Vite + React + TypeScript (strict)                                                                                           |
| Prerender / SEO | `vite-react-ssg`. Check that it works with the installed React version first; if it doesn't, stop and propose an alternative |
| Routing         | react-router (comes with vite-react-ssg)                                                                                     |
| Smooth scroll   | `lenis` (+ `lenis/react`)                                                                                                    |
| Motion          | `gsap` + ScrollTrigger + SplitText (via `@gsap/react` `useGSAP`)                                                             |
| 3D              | `three` + `@react-three/fiber` + `@react-three/drei`                                                                         |
| Styling         | Tailwind CSS v4 + CSS custom properties for tokens                                                                           |
| Lint            | ESLint + typescript-eslint, Prettier                                                                                         |

Installed (Phase 3): react 19.3.1 · react-dom 19.3.1 · vite 8.4.1 · @vitejs/plugin-react 6.3.1 · vite-react-ssg 0.9.3 · react-router-dom 6.30.6 (vite-react-ssg needs v6) · typescript 6.0.3 (typescript-eslint supports <6.1; TS 7 not yet) · tailwindcss + @tailwindcss/vite 4.3.5 · lenis 1.3.30 · gsap 3.15.1 · @gsap/react 2.1.2 · three 0.187.0 · @react-three/fiber 9.8.2 · @react-three/drei 10.7.9 · eslint 10.16.0 · typescript-eslint 8.74.0 · prettier 3.10.2.

Known risk: `npm audit` flags react-router 6.x (open redirect via `<Link>`/`navigate`, SSR error deserialization, matchPath ReDoS). On this site routes are static and no user input reaches navigation, so exposure is low. Revisit if vite-react-ssg supports react-router 7.

## Routes

| Path       | Purpose                                                                                 |
| ---------- | --------------------------------------------------------------------------------------- |
| `/`        | The whole funnel: hero → work → why → packages → builder → process → proof → FAQ → book |
| `/work`    | All reels, filterable: Events · Weddings · Birthdays · Brands                           |
| `/privacy` | Required because the form collects personal data (UK GDPR)                              |
| `*`        | 404 with a "Book a shoot" CTA                                                           |

## Folder tree

```
src/
  main.tsx                # vite-react-ssg entry
  routes.tsx
  pages/                  # Home, Work, Privacy, NotFound
  sections/               # one file per home section
  components/             # Logo, Button, ReelCard, VideoPlayer, StickyCTA, PackageCard, Builder, EnquiryForm
  three/                  # ClothScene (lazy chunk) + shaders/
  theme/                  # colourways.ts + useColourway (sets data-colourway on <html>, dye-sweep transition)
  motion/                 # lenis.ts, gsap.ts (register plugins once), hooks (useReveal, useSplit)
  content/                # site.ts, pricing.ts, reels.ts, testimonials.ts, faq.ts  ← all copy/data
  lib/                    # booking.ts (WhatsApp/mailto builders), seo.ts (JSON-LD), env.ts
  styles/                 # tokens.css, global.css
public/
  media/reels/            # encoded output only: <slug>.mp4, <slug>.webm, <slug>.jpg
  fonts/  og/  robots.txt
media/source/             # raw footage (gitignored)
scripts/encode.sh
```

## Data flow

`docs/CONTENT.md` (human source) → `src/content/*.ts` (typed data) → sections render it. No copy is hard-coded in components. Pricing feeds three things: the cards, the builder total and the JSON-LD `Offer`s.

## Motion system

- `motion/lenis.ts`: one Lenis instance; `lenis.on('scroll', ScrollTrigger.update)`; `gsap.ticker.add(t => lenis.raf(t*1000))`; `gsap.ticker.lagSmoothing(0)`.
- Register plugins once in `motion/gsap.ts`. Components use `useGSAP({ scope })`, so animations are reverted automatically on unmount.
- Reduced motion (`matchMedia('(prefers-reduced-motion: reduce)')`): skip Lenis, skip pins, set end states immediately. Use `gsap.matchMedia()` for this and for breakpoints.
- During SSR/prerender, never touch `window`. All motion starts in effects.

## WebGL (one signature moment)

- `three/ClothScene.tsx` (+ `clothShader.ts`, mounted by `components/HangingTags.tsx`): reels hang as fabric swatch tags. Each one is a subdivided plane with a video texture and a vertex shader that sways and drapes with scroll velocity (pinned at the top hole).
- Load it with `React.lazy` only after the hero has painted and the section is near the viewport.
- Gate it: use WebGL only if WebGL2 is present, reduced motion is off, and `navigator.hardwareConcurrency >= 4` (or the device is not low-memory).
- Fallback: the same tags as DOM `<video>` cards with a CSS/GSAP sway (and no sway when reduced motion is on).
- Pause the render loop when off-screen (`frameloop="demand"` or an IntersectionObserver). Dispose textures and video elements on unmount. Cap DPR at 1.5.

## Video pipeline

- Raw clips go in `media/source/`, then `scripts/encode.sh` (ffmpeg) writes:
  - 720×1280 H.264 MP4 (`-crf 26 -movflags +faststart`, no audio for previews)
  - VP9/AV1 WebM
  - a JPG/AVIF poster
- Budget: ≤2.5 MB per preview reel. Full-length versions with audio load only on click.
- `VideoPlayer`: `muted playsinline loop preload="none"` plus a poster. It plays and pauses through an IntersectionObserver, and at most 3 videos play at once.

## Booking

- `lib/booking.ts` builds the WhatsApp link (`https://wa.me/447308486792?text=…`) and the mailto link from the builder or form state.
- `EnquiryForm`: if `VITE_FORM_ENDPOINT` is set, it POSTs JSON there. Otherwise it falls back to the WhatsApp/mailto prefill. It validates on the client and has error and success states.

## SEO

- Prerendered HTML per route, with a title, meta description, canonical URL and OG image for each.
- JSON-LD: `LocalBusiness` (Edinburgh, contact details, areaServed) plus an `Offer` per package with GBP prices.
- `sitemap.xml` and `robots.txt`.

## Performance budget

- Lighthouse mobile: Performance ≥90, Accessibility ≥95, SEO ≥95.
- LCP <2.5s (the LCP element is the hero poster, preloaded), CLS <0.1, INP <200ms.
- Initial JS <200 KB gzip, excluding the lazy three.js chunk.
- Fonts: self-hosted woff2, 2 families at most, preload the display font.
