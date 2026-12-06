You are a senior web designer and creative front-end engineer (award-site level: Awwwards SOTD / FWA). Build a cinematic, conversion-focused portfolio website for **Rayofshola**, an **event & wedding content creator** based in Edinburgh, UK. Rayofshola shoots on a phone and delivers social-ready vertical reels, TikToks and Stories, fast. The service sits alongside a traditional videographer rather than replacing one.

## Hard constraints (read first)

- Work ONLY inside `/Users/phatlines/Developer/RayofShola`. Never read or write outside it.
- Stack: Vite + React + TypeScript (strict), Lenis (smooth scroll), GSAP + ScrollTrigger (+ SplitText, now free), three.js via @react-three/fiber + @react-three/drei, Tailwind CSS v4. Check the current stable version of each package before installing. Anything beyond these needs my OK first.
- Pages must be prerendered to static HTML for local SEO, e.g. with vite-react-ssg. Check that it works with the React version you install. If it doesn't, propose an alternative and stop.
- Goal: turn visitors into paying clients. Every section must move people toward booking. Target: 9/10 or better on the scorecard below, with evidence.
- Prices, packages and contact details below are fixed. Never change, round or "improve" them.
- Never invent testimonials, client names, stats, awards or reviews. Where any is needed, use a clearly marked placeholder (`TODO(content): …`) and list it for me.
- No deploy, no `git push`, no paid services, no API keys in code. Read optional keys from env vars only (`VITE_FORM_ENDPOINT`).

## Workflow (has gates, do not skip)

**Phase 0: Docs, after I approve. Write these before any app code:**

- `CLAUDE.md`. Its first instruction must be exactly:
  "Remember that I have ADHD while giving me answers: be concise and don't overload me. Before doing any task, read PRODUCT.md, DESIGN.md (once it exists), docs/ARCHITECTURE.md, docs/CONTENT.md and docs/PLAN.md."
  After that come project commands, conventions, the forbidden actions from this prompt, and the "done when" checks.
- `PRODUCT.md` (impeccable init): business, audience, offer, conversion goals.
- `DESIGN.md` (written in the visual-world phase, after a direction is picked): tokens (colour, type, spacing, radii), motion language (eases, durations, rules), component inventory, reduced-motion behaviour.
- `docs/ARCHITECTURE.md`: folder tree, routing and prerendering, how the animation system is wired (one Lenis instance ↔ ScrollTrigger ↔ gsap.ticker), the three.js scene lifecycle, the video pipeline, the performance budget, and how content data flows.
- `docs/CONTENT.md`: all site copy, plus pricing as the single source of truth. This maps to `src/content/*.ts`.
- `docs/PLAN.md`: phased checklist with a checkbox per task.
- `.gitignore` covering node_modules, dist, build caches, .env*, except .env.example, OS/editor junk, coverage, Lighthouse reports, `/raw-footage`, and large source media.
- Run `git init` and make one local commit. Then STOP and show me the file list with one line per file.

**Phase 1: Plan, then STOP.**

1. Read this brief. Look at the two references in a browser: https://gobo.framer.media/ and https://createstudio.framer.media/work. Take ideas from them; don't copy them. For each one, write down 3 specific techniques worth taking and 1 thing to avoid. Do not copy their layouts, copy or assets.
2. If a `web-designer` or `impeccable` or `taste` or `better*` skill is available, load it and follow its process.
3. Send me a plan of no more than one screen:
   - 3 creative directions, one line each. Recommend one.
   - The sitemap and section order, with the conversion job of each section.
   - The single signature WebGL moment.
   - The asset list you need from me.
   - Risks.
     Then STOP and wait for my approval.

**Phase 2+: Build, following docs/PLAN.md.** Work one phase at a time. At the end of each phase, run the checks, tick PLAN.md, commit locally, and give me a 3-line status. Keep going unless a stop condition hits.

## What they actually sell (from their promo flyer; this is the positioning)

- Who it's for: couples and event hosts first (weddings, parties, celebrations), then brands and businesses.
- Services: Event & Wedding Content • Reels • Social Media Content.
- Main argument, to use as a comparison section:
  - A traditional videographer gives you a polished, cinematic keepsake.
  - A mobile content creator gives you instant, social-ready memories.
  - "Best of both? You can have both."
  - Position Rayofshola as an add-on to a videographer, never as a cheaper replacement.
- The 6 reasons to book (use all of them, in this order):
  1. Social-first content: vertical Reels, TikTok and Stories made for your phone.
  2. Capture the in-between moments: behind-the-scenes, guest reactions, details and spontaneous moments.
  3. Quicker turnaround: content while the excitement is still fresh, not weeks later.
  4. Discreet & agile: a phone moves naturally through your event and catches authentic moments without a large camera setup.
  5. Trend-ready: dynamic angles, transitions and current social-media storytelling.
  6. More than the "big moments": your entrance matters, but so do the laughs, hugs, dancing, details and little moments you missed.
- Key lines (use them word for word):
  - "Because your event deserves content you can actually enjoy, post and share while the memories are still fresh."
  - "Don't just host the moment. Create content from it."
  - "Capture. Create. Connect."
- The likely objection to handle: "I already have a videographer." The answer is "you can have both."

## Brand (from their Canva flyer and rate card)

- Name: **Rayofshola**, with a "✦" sparkle after the script logo. Tagline: "Capture. Create. Connect." On the rate card the descriptor is "Mobile Videography".
- Other lines to use: "Simple. Transparent. Tailored for You." / "Your story deserves to be told beautifully." / "Thank you for supporting a small business."
- Flyer visual cues:
  - warm caramel and tan photography
  - a hand holding a phone, with the event playing on the phone's screen
  - a film-strip motif
  - a big italic serif for display type ("EVENT & WEDDING")
  - joyful, celebratory guests
    Treat "the event seen through the phone screen" as a key visual idea.
- Palette: warm cream paper (~#F7F0E8), cocoa/chocolate brown (~#6B3D24), deep espresso (~#3E2416), and white cards. Treat these hex values as estimates. Confirm them with me or sample from an export, and lock them in DESIGN.md. You may add one light accent for the cinematic dark sections, such as a warm golden-hour amber that comes from the "Ray" in the name. No purple gradients, no neon.
- Type: the script/brush wordmark (ask for the logo as SVG or PNG; until then, use a placeholder flagged `TODO(asset)`), spaced uppercase serif headings, and a clean sans for body. Pick fonts that are free to self-host. Use 2 families at most plus the logo.
- Feel: warm, personal, premium-but-approachable, golden hour. This is a creator who shoots cinema on a phone. Avoid "corporate agency" and avoid "generic dark dev portfolio".

## Offer (exact; render from `src/content/pricing.ts`)

| Package                         | Price | Coverage        | Deliverables               | Delivery | For                                |
| ------------------------------- | ----- | --------------- | -------------------------- | -------- | ---------------------------------- |
| Short & Sweet                   | £100  | Up to 2 hours   | 1 edited video (30–60s)    | 2–3 days | Small moments or quick content     |
| The Essential                   | £180  | Up to 4 hours   | 2 edited videos (30–90s)   | 3–4 days | Events, mini events                |
| **The Standard** (Most Popular) | £250  | Up to 4–5 hours | 3 edited videos (30–90s)   | 4–5 days | Events, businesses & launches      |
| The Premium                     | £400  | Up to 8 hours   | 4–5 edited videos (30–90s) | 5–7 days | Full-day events & premium projects |

- Add-ons: additional hour £40 · raw footage £30 · extra edited video £30 each · travel outside Edinburgh POA.
- What clients get: high-quality 4K mobile footage, professional editing and storytelling, fast and reliable communication, and content tailored to their brand and audience.
- Perfect for: events, brands & businesses, content creation, social media, personal occasions.
- Contact: phone/WhatsApp 07308486792 (link as +447308486792), rayofshola@gmail.com, Instagram @rayofshola.

## Experience direction

- The core idea: the camera is a phone, so the work is **vertical (9:16)**. Design the portfolio around vertical video, not 16:9 thumbnails.
- Signature WebGL moment (exactly one; make it excellent): a curved, scroll-driven ribbon of vertical video planes (reel cards on a bent arc), lit by a soft "ray of light" / light-leak shader that ties into the brand name. It loads lazily as its own chunk. Its fallback is a CSS/GSAP horizontal reel with the same content.
- Motion language: weighted, filmic eases. Use SplitText line reveals, clip-path wipes like a shutter or iris, film-grain/light-leak overlays at low opacity, and pinned sections (pin only where it serves the story). Every animation needs a reason to exist.
- Sections (refine in Phase 0):
  1. Hero: the event playing inside a phone screen, the promise "Don't just host the moment. Create content from it.", and a CTA.
  2. Selected work: vertical reels by category (weddings, events, brands).
  3. Why a content creator: the 6 reasons, plus the "videographer vs content creator → you can have both" comparison.
  4. Packages: pricing cards, Standard highlighted.
  5. Package builder: pick a tier, toggle add-ons, see a live total, then a "Book this" button opens WhatsApp or email prefilled with the selection.
  6. Process: book → shoot → edit → deliver, with the delivery days.
  7. Social proof: placeholders.
  8. FAQ: objection handling. Start with "I already have a videographer".
  9. Final CTA.
  10. Footer.
- The primary CTA is always 1 tap away: a sticky "Book a shoot" button with WhatsApp/email/Instagram options. Use the same verb everywhere.
- Enquiry form fields: name, date, event type, package, message. If `VITE_FORM_ENDPOINT` is set, POST to it. Otherwise fall back to a prefilled mailto/WhatsApp message. Validate on the client and show clear error and success states.

## Engineering rules

- One Lenis instance driven by `gsap.ticker`, wired to ScrollTrigger. Clean up every animation on unmount with `gsap.context` / `useGSAP`. No layout thrash.
- `prefers-reduced-motion`: no smooth-scroll hijack, no pinning, no WebGL; show static posters and keep all content reachable. Low-power or no-WebGL devices get the fallback reel.
- Video: provide MP4 (H.264) and WebM/AV1 versions, 720×1280, under 2.5 MB per reel. Use `muted playsinline loop`, a poster image, and play/pause through IntersectionObserver. Never autoplay with sound. Write the ffmpeg commands into `scripts/encode.sh`.
- Images: AVIF/WebP with explicit sizes. Self-host fonts and preload the heading font.
- SEO and local search: per-page title and meta, Open Graph image, `LocalBusiness` + `Offer` JSON-LD with the real prices, sitemap.xml, robots.txt. Target keywords like "wedding content creator Edinburgh", "event content creator Edinburgh" and "wedding reels Edinburgh".
- Accessibility (WCAG 2.2 AA): semantic landmarks, visible focus, keyboard access for the reel and the builder, captions or descriptions for videos, and contrast checked against the brown and cream palette.

## Scorecard: must reach ≥9/10 average before "done"

Score each item 1–10 and cite evidence such as screenshots, a Lighthouse JSON path or test output:

1. First impression / brand fit
2. Clarity of offer within 5 seconds
3. CTA reachability
4. Pricing clarity
5. Motion craft
6. Mobile experience at 375px
7. Performance: Lighthouse mobile ≥90, LCP <2.5s, CLS <0.1, initial JS <200 KB gzip excluding the lazy 3D chunk
8. Accessibility: Lighthouse ≥95 plus a manual keyboard pass
9. SEO: Lighthouse ≥95
10. Trust signals

Any item below 9 needs a fix, not a justification.

## Stop and ask me before

- Adding any dependency not listed above.
- Deleting any file you didn't create.
- Using any stock or AI-generated footage.
- Changing the creative direction once it's approved.
- Starting any step after the same error has failed 3 times.

## Done when

- `npm run build` and `npm run typecheck` both pass, `npm run lint` is clean, and the prerendered HTML contains the real content.
- You captured screenshots at 375, 768, 1280 and 1920px and reviewed them. The reduced-motion pass is verified.
- Keyboard can be used on website
- The scorecard is ≥9 with evidence and docs/PLAN.md is fully ticked.
- You give me a final list of every `TODO(content)` / `TODO(asset)` I still need to provide.
