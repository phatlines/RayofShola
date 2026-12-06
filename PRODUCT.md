# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript (strict), Lenis, GSAP + ScrollTrigger + SplitText, three.js via @react-three/fiber + drei, Tailwind CSS v4, static prerender (vite-react-ssg or equivalent). Chosen by the owner. Details in docs/ARCHITECTURE.md.

## Users

Three equal client groups, all booking a content creator for a specific date:

- **Event hosts**: weddings, birthdays, parties and celebrations. They want to post and share their day while it's still fresh.
- **Brands & businesses**: launches, activations and social content. They want trend-ready vertical content fast.
- **Content/social clients**: individuals who need Reels, TikTok and Stories content.

Situation: most visitors arrive on a phone from Instagram (@rayofshola). They are comparing options and checking price, style and availability before sending a message.

## Product Purpose

The website turns visitors into enquiries and then bookings: a WhatsApp message, an email or a submitted form for a specific package and date. Success means more qualified enquiries that name a package and a date.

## Positioning

Rayofshola is a **mobile content creator** for events, weddings and brands. Shot in 4K on a phone, edited for social, delivered within days.

- The service complements a traditional videographer and does not replace one. "Traditional videographer = polished, cinematic keepsake. Mobile content creator = instant, social-ready memories. Best of both? You can have both."
- The edge: discreet and agile (no big camera rig), it catches the in-between moments, the content is trend-ready, and turnaround takes days, not weeks.

## Operating Context

- Based in Edinburgh. Travel outside Edinburgh is priced on request (POA).
- Bookings happen by WhatsApp/phone (07308486792), email (rayofshola@gmail.com) or Instagram (@rayofshola). There is no booking system or payments on the site.
- Deliverables are vertical (9:16) edited videos of 30–90 seconds. Raw footage is an add-on.
- It's a small business. The owner says "Thank you for supporting a small business."

## Capabilities and Constraints

- Packages and prices are fixed (source: Canva rate card). docs/CONTENT.md is the single source of truth and must not be changed without the owner.
- Undecided: deposits, cancellation policy, booking lead time, whether the form uses a backend (`VITE_FORM_ENDPOINT`) or falls back to mailto/WhatsApp, the domain and the hosting.

## Brand Commitments

- Name: **Rayofshola**, written with a "✦" sparkle.
- Taglines: "Capture. Create. Connect." and "Your story deserves to be told beautifully."
- Lines to keep: "Don't just host the moment. Create content from it." / "Because your event deserves content you can actually enjoy, post and share while the memories are still fresh." / "Simple. Transparent. Tailored for You."
- Existing collateral uses warm cream and cocoa-brown tones with a script wordmark. These are reference only; new-work decides the site's visual world.
- Logo: a new logo is being designed. Use a placeholder wordmark until then, built so it can be swapped in one place.

## Evidence on Hand

- The owner has real reels/footage and client testimonials. They are not in the repo yet; they go into `media/source/` (gitignored) and `src/content/`.
- Two Canva sources: the rate card (DAHVfEY4Iz0) and the promo flyer (DAHWwXMbBPY).
- None yet: client logos, stats, awards or press. Never fabricate them. Use `TODO(content)` placeholders until real ones arrive.

## Product Principles

1. **Every scroll leads to a booking.** The next step (WhatsApp, email or form) is always one tap away.
2. **Show the work, vertically.** The proof is the reels themselves, in the 9:16 frame they are made for.
3. **Transparent beats clever.** Prices, coverage and delivery times are visible and exact.
4. **Fast and personal.** Copy reads like a person, not an agency. Speed of delivery is part of the pitch.
5. **Honest proof only.** Every testimonial, clip and claim is real.

## Accessibility & Inclusion

WCAG 2.2 AA. Respect `prefers-reduced-motion` with no scroll hijacking, no pinning and no WebGL. Videos are muted by default and carry text descriptions. Mobile-first at 375px.
