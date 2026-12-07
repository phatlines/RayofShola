# References: what "cinematic" means here

Studied 2026-12-07: `@dtawuxui` video (16 s, frame by frame at 5 fps), gobo.framer.media (home + project page, hovers), createstudio.framer.media (home scroll + /work, hovers). Steal the devices, not the look.

## The common rules

- **Footage is the colour.** The page itself is near-black (video, gobo) or one neutral (createstudio). Colour comes from the images. One hot accent (orange/coral) on a few words and the main button only.
- **One continuous take.** No section "appears"; each state turns into the next (bars become frames, a frame becomes the page, a strip rises from below). Nothing just fades in.
- **Type is either huge or tiny.** Huge display words set against the footage; everything else small (11 to 13 px) as labels, timecodes and lists. Almost nothing in between.

## Devices, with where they come from

| # | Device | Source | Use for Rayofshola |
|---|---|---|---|
| 1 | Preloader: thin bars fill bottom-up, thicken, then **become the first image slices** | video 0 to 2 s | Bars = film frames → open into the hero strip |
| 2 | **Arched window** (rounded top, like a stage arch) with a vertical **film strip running through it** | video 2 to 9 s | Hero: reels scroll through the arch |
| 3 | Side lists that track the active frame with a ▶ marker (left = projects, right = disciplines) | video 2 to 9 s | Left = event types, right = what you get |
| 4 | **Shared-element zoom**: the chosen frame scales from the arch to full screen, dimmed | video 9.0 to 9.6 s | Scroll out of the hero into a full-bleed reel |
| 5 | Dimmed full-bleed frame, slow zoom, **horizontal strip rises from the bottom and keeps moving** | video 10.4 to 16 s | Work band |
| 6 | Compact nav **card** top-left (name, role, Menu +, Start a project) | video | Nav card with "Book a shoot" |
| 7 | Curved, 3D-bent carousel; cards bend away at the edges like a curved screen | gobo home | Optional later (WebGL) |
| 8 | Card hover: image **breaks into pixel blocks**; name **decodes** from scrambled letters | gobo home | Reel hover + titles |
| 9 | `[ START A PROJECT █ ]`: bracket button with a blinking cursor block | gobo nav | Nav CTA |
| 10 | Full-bleed hero photo with **giant type over it**, accent on one word | createstudio home | Hero headline over footage |
| 11 | Giant word with the footage **showing through the letters** as you leave the hero | createstudio "let's create" | "Let's create" before the footer |
| 12 | **Pinned word stack**: "we listen / we imagine / we create" lands one by one, last one in accent | createstudio | Process: Book / Shoot / Edit / Post |
| 13 | Project panels stack over each other at full bleed, centred title + small caption | createstudio | Packages or featured reels |
| 14 | Nav links: **letter roll** on hover + colour change; small superscript counts | createstudio | Nav links |
| 15 | Live clock + city in the corner, `// 00.01°` style labels | createstudio | "Edinburgh 21:04" |

## What we had wrong

Five drenched colour fields + a lace pattern on every surface + one wide display face at every size. That is decoration, not cinema: no footage, no continuous motion, no scale contrast.

## Blocker

Every reference is carried by real imagery. Placeholders can hold the system, but the site only becomes cinematic when the owner's reels go in (`media/source/` → `scripts/encode.sh`).
