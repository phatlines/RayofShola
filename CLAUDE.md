# CLAUDE.md: Rayofshola website

Remember that I have ADHD while giving me answers: be concise and don't overload me. Before doing any task, read PRODUCT.md, DESIGN.md (once it exists), docs/ARCHITECTURE.md, docs/CONTENT.md and docs/PLAN.md.

## Answer style

- Short. Lead with the result. Use 3–5 bullets at most and one decision per message.
- End with the single next step or a single question, never a menu of five.

## What this is

A cinematic, conversion-first portfolio site for Rayofshola, an event, wedding and brand content creator in Edinburgh. Goal: turn visitors into bookings. Full brief: `PROMPT.md`. Product truth: `PRODUCT.md`.

## Commands (after scaffold)

- `npm run dev`: local dev server
- `npm run build`: prerendered static build to `dist/`
- `npm run typecheck` / `npm run lint`
- `npm run preview`: serve `dist/`
- `scripts/encode.sh <in> <name>`: encode a reel to MP4 + WebM + poster

## Rules

- Work only inside this folder.
- Prices and packages live in `src/content/pricing.ts`, mirrored from docs/CONTENT.md. Never change, round or "improve" them.
- Never invent testimonials, clients, stats or awards. Use `TODO(content): …` placeholders.
- The logo is a placeholder until the new one arrives. Keep it in one component, `src/components/Logo.tsx`.
- Use one Lenis instance driven by `gsap.ticker`. Clean up every animation with `useGSAP` / `gsap.context`.
- There is one WebGL scene, lazy-loaded, with a non-WebGL fallback.
- Reduced motion means no smooth-scroll hijack, no pinning and no WebGL.
- Secrets go only in env vars (`VITE_FORM_ENDPOINT`). Never commit `.env`.

## Stop and ask before

- adding a dependency that isn't in docs/ARCHITECTURE.md
- deleting files you didn't create
- using stock or AI-generated footage
- changing the approved visual direction (DESIGN.md)
- `git push`, deploying, or anything paid
- continuing after the same error has failed 3 times

## Done when (per phase)

- `npm run build`, `npm run typecheck` and `npm run lint` all pass.
- You checked screenshots at 375, 768, 1280 and 1920px.
- docs/PLAN.md is ticked.
- You gave me a 3-line status.
