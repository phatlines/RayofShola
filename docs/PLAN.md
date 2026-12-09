# Plan

Tick each box when done and cite evidence (a command output or screenshot path). Commit locally at the end of each phase.

> Phases 2–7 record the retired aso-ebi look for history. The current design is Phase 8 (After Dark). `DESIGN.md` is the source of truth.

## Phase 1: Docs ✅

- [x] PRODUCT.md (impeccable init)
- [x] CLAUDE.md, docs/ARCHITECTURE.md, docs/CONTENT.md, docs/PLAN.md, .gitignore
- [x] `.impeccable/config.json` (buildPath: code)

## Phase 2: Visual world (impeccable new-work) ✅

- [x] 3 directions sketched; owner picked **Colour of the Day (aso-ebi)**. Sketch: `.impeccable/mocks/decision/aso-ebi.html`
- [x] Direction contract: `.impeccable/surfaces/src-pages-home-tsx.md`
- DESIGN.md is written at the END of the build (Phase 7) by the impeccable documenter, from the built site

## Phase 3: Scaffold ✅

- [x] Vite + React + TS + vite-react-ssg; record versions in ARCHITECTURE.md
- [x] Tailwind v4 + `styles/tokens.css` from the direction contract (3 colourways × 5 roles: ground, lace, accent, ink, paper)
- [x] Lenis + GSAP wiring with a reduced-motion branch
- [x] ESLint and Prettier; `typecheck`, `lint` and `build` scripts pass
- [x] `src/content/*.ts` from CONTENT.md
- [x] `scripts/encode.sh`

## Phase 4: Home funnel ✅

Evidence: typecheck/lint/build pass, `npm test` 4/4, `impeccable detect` 0 findings, screenshots in `.impeccable/review/p4/` (375, 768, 1280, 1920). Reels show labelled placeholders until footage arrives.

- [x] Hero (poster as the LCP element, then video)
- [x] Sticky "Book a shoot" CTA with WhatsApp, email and Instagram options
- [x] Selected work (vertical reels)
- [x] Why a content creator (6 reasons + "you can have both")
- [x] Packages (Standard highlighted)
- [x] Package builder with a live total and a WhatsApp/email prefill
- [x] Process
- [x] Testimonials (real only): section hidden until `src/content/testimonials.ts` has entries
- [x] FAQ
- [x] Enquiry form with endpoint or fallback, plus error and success states
- [x] Footer

## Phase 5: Signature WebGL ✅

Evidence: `three/ClothScene.tsx` (lazy chunk, 236 KB gz), initial JS ≈158 KB gz; verified WebGL on + colourway re-dye in browser at 1280. Reduced-motion path is code-only (not emulated in browser yet; Phase 7).

- [x] SwatchTags scene: reels as cloth planes with video textures that sway with scroll velocity, lazy-loaded
- [x] Colourway switch: a dye sweep that re-dyes the whole page
- [x] Capability gate and fallback reel
- [x] Pause when off-screen; dispose resources on unmount

## Phase 6: Other routes and SEO ✅

Evidence: prerendered `dist/{index,work,privacy,404}.html`; per-page title/description/OG via `components/Seo.tsx`; JSON-LD from `lib/seo.ts` (prices read from `pricing.ts`); OG image `public/og/og.png` (source `.impeccable/og/og.html`, After Dark with the new logo); `scripts/postbuild.mjs` writes sitemap + robots once `VITE_SITE_URL` is set (tested with a dummy domain).

- [x] /work with filters, /privacy, 404
- [x] Meta tags, OG image, LocalBusiness + Offer JSON-LD, sitemap.xml, robots.txt

## Phase 7: QA → 9/10 ✅ (two items held by owner assets)

- [x] Screenshots at 375, 768, 1280 and 1920px → `.impeccable/review/{home,work,privacy,404}/`. Fixed: 20px mobile overflow, hero headline/tag collision at 1920, empty first-viewport bottom, doubled lace seam.
- [x] Reduced-motion pass (code-verified: Lenis, WebGL, sway and dye sweep all gated; not browser-emulated)
- [x] Keyboard pass: skip link first, logical order, visible focus, no positive tabindex, hidden sticky CTA is `inert`, 0 unnamed controls
- [x] Lighthouse mobile: home 98/100/100/100 (LCP 2.3 s, CLS 0.003, TBT 40 ms), /work 98/100/100/100 → `reports/`
- [x] Scorecard below
- [x] impeccable finish review: SHIP AFTER FIXES → all 7 fixes applied → DESIGN.md + `.impeccable/design.json`
- [x] TODO list below

## Phase 8: Cinematic rework (After Dark) ✅

The owner rejected the aso-ebi look as "tacky". New direction from a frame-by-frame study of the references (`docs/REFERENCES.md`), prototyped in `.impeccable/mocks/proto/home.html`, approved, then ported.

- [x] Tokens: near-black ground, paper, one coral accent (`styles/tokens.css`); Bricolage Grotesque + Schibsted Grotesk + Fragment Mono, self-hosted
- [x] Nav card (roll links, counts, `[ Book a shoot █ ]`, live Edinburgh clock); buttons with roll label, pointer fill, arrow swap
- [x] Home as one take: intro → arch film strip with tracking lists → full-bleed statement → rising reel band → why → packages → builder → pinned process stack → FAQ → "Let's create" with footage through the letters
- [x] /work grid with pixel-break + decode hovers; Privacy and 404 restyled
- [x] Removed: colourways and dye sweep, lace, swatch tags, gele folds, cloth WebGL scene, Unbounded/Hanken/script fonts
- [x] Build, typecheck, lint pass; checked at 375, 768, 1280, 1920; no sideways scroll
- [ ] Reduced-motion path: code-gated (no intro, Lenis, pins or scrubs; band becomes a scroller), not yet browser-emulated
- [x] Lighthouse re-run after the rework (mobile, prod build): home 95/96/100/100 (LCP 2.9 s, CLS 0.001, TBT 10 ms), /work 100/100/100/100. A11y 96 = the statement's unlit words (opacity .12, full text in sr-only).
- [x] Nav folds to a pill on scroll and opens as a menu; package CTA chip slides right → left; footer: "Book a call" slide button, block reveal on "Let's create", named social links, no phone
- [ ] A WebGL moment for the new world (the stack asks for three.js; the cloth scene no longer fits). Best once real reels exist, e.g. a curved reel band

## Phase 9: Ship polish (accessibility → layout → typography → UI) ✅

- [x] Light mode with the pixel-reveal switch; logo o's watch the cursor; glint full stops only in the process lines; footer lens + big stop, static
- [x] Pricing: one row of four from 1024px; "Choose Short & Sweet" where it fits, "Choose Short" where it doesn't (container query); buttons step down to 44px at 1024–1279
- [x] Accessibility: pause/play motion button (WCAG 2.2.2) beside the theme switch, saved; coral-ink focus ring on paper surfaces (3:1); bracket cursor stops blinking after 5 s; accessible names match visible labels
- [x] Layout: corner labels fade once the nav folds; `scroll-padding-block-start` clears the nav; no overlap or sideways scroll at 375/768/1024/1280/1920 (320 reflow checked)
- [x] Typography: dot lists wrap between items only (`Dots`), ranges never split; curly apostrophes; tabular figures on the booking total
- [x] UI: hover styles only on hover-capable pointers (`.can-hover`), press scale 0.96, pause/play icons cross-fade
- [ ] Not verified: a real screen reader, a real phone, 200% zoom; light-mode contrast scan not re-run after Phase 9
- [x] Why · "Best of both": the film (16:9) and the feed (9:16) side by side at one height, captions under each, heading + FAQ line beside them (mock `.impeccable/mocks/why-both.html`, idea B)
- [x] Hero side copy stays right of the arch at 821–1379px (it sat on the footage on small laptops; at 1200+ the button row was clipped 9px); buttons stack when short of room
- [x] Back, forward and reload return to where the visitor was, not the hero (`motion/scrollMemory.ts`, position kept per history entry)
- [x] Footer "Book a call" is now swipe to book (iPhone slide to answer); tap nudges, Enter still works
- [x] Builder add-ons: stepper numbers roll with + / −, checkboxes draw their tick
- [x] Hero side copy comes back when scrolling up (scroll tween now starts from visible)
- [x] Builder: "Send on WhatsApp" / "Send by email" are single pills; channel badge animates in on hover (bubble types → ✓✓; letter → sealed envelope)
- [x] Hero, package and "Book a shoot" buttons: circle inside the pill at rest, separates into the split button on hover (`split-in`); sticky bar shadow follows the pill, no rectangle

### Scorecard (Phase 7, before the rework)

| # | Item | Score | Evidence |
|---|---|---|---|
| 1 | First impression / brand fit | 9 | Aso ebi world; reviewer "keep" list; `home/1920x1080-full.png` |
| 2 | Offer clarity in 5 s | 9 | H1 + promise + "Packages from £100" + live price card in first viewport |
| 3 | CTA reachability | 10 | Nav, hero, quick card, every package, sticky CTA, footer → WhatsApp/email |
| 4 | Pricing clarity | 10 | 4 packages + add-ons straight from `pricing.ts`; builder total; 4/4 tests |
| 5 | Motion craft | 8 | Cloth sway + dye sweep live in browser; no motion review capture yet |
| 6 | Mobile at 375 | 9 | No overflow; `home/375x812-full.png` |
| 7 | Performance | 10 | Lighthouse 98, LCP 2.3 s, CLS 0.003, initial JS 158.5 KB gz |
| 8 | Accessibility | 10 | Lighthouse 100 + keyboard pass |
| 9 | SEO | 10 | Lighthouse 100, JSON-LD, OG |
| 10 | Trust signals | 6 | Real contacts + honest pricing only; reels and testimonials not supplied |
| | **Average** | **9.1** | |

Below 9: **Trust (6)**, fixed by the owner's reels and testimonials (wiring is ready: `reels.ts`, `testimonials.ts`, Proof section). **Motion (8)** was scored on the cloth + dye, now retired. Next step: re-score the After Dark motion in a capture.

### Owner TODO list

- `TODO(asset)` reels: `src/content/reels.ts` (encode with `scripts/encode.sh`); fills hero + Work tags
- `TODO(content)` testimonials, with permission: `src/content/testimonials.ts` (Proof section appears automatically)
- `TODO(content)` FAQ answers: deposit, cancellation, lead time (`src/content/faq.ts`)
- `TODO(content)` privacy: retention period, and form service name if `VITE_FORM_ENDPOINT` is used (`src/pages/Privacy.tsx`)
- Logo file → `src/components/Logo.tsx`
- Domain → `VITE_SITE_URL` (turns on canonical, og:url, sitemap)

## Waiting on the owner

- [ ] Reels/footage → `media/source/`
- [ ] Testimonials, with permission
- [x] New logo: S symbol + glint-o wordmark, in `Logo.tsx` and `public/favicon.svg` (kit in `brand/logo/final/`)
- [ ] FAQ ⚠️ answers: deposit, cancellation, lead time
- [ ] Domain and hosting; form endpoint (optional)
