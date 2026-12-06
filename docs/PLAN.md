# Plan

Tick each box when done and cite evidence (a command output or screenshot path). Commit locally at the end of each phase.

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

## Phase 6: Other routes and SEO

- [ ] /work with filters, /privacy, 404
- [ ] Meta tags, OG image, LocalBusiness + Offer JSON-LD, sitemap.xml, robots.txt

## Phase 7: QA → 9/10

- [ ] Screenshots at 375, 768, 1280 and 1920px
- [ ] Reduced-motion pass
- [ ] Keyboard pass
- [ ] Lighthouse mobile: Performance ≥90, Accessibility ≥95, SEO ≥95; save the JSON to `reports/` (gitignored)
- [ ] Scorecard (PROMPT.md) ≥9 average, with evidence
- [ ] impeccable finish review → verdict → DESIGN.md + `.impeccable/design.json` (documenter)
- [ ] Final list of `TODO(content)` and `TODO(asset)` items for the owner

## Waiting on the owner

- [ ] Reels/footage → `media/source/`
- [ ] Testimonials, with permission
- [ ] New logo (placeholder until then)
- [x] FAQ ⚠️ items: deposit, cancellation, lead time
- [ ] Domain and hosting; form endpoint (optional)
