---
name: Rayofshola
description: After Dark. One continuous take; the footage is the colour.
colors:
  ground: "#0a0908"
  raise: "#151311"
  paper: "#eee9e1"
  soft: "#c9c2b8"
  mute: "#8f8880"
  accent: "#ff5a3c"
  accent-ink: "#b3361f"
  line: "rgb(238 233 225 / 0.14)"
  field: "#ffffff"
  error: "#9b1c1c"
  error-dark: "#ff9f8f"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, max(10.6vw - 16px, 16.1vw - 100px), 13rem)"
    fontWeight: 800
    lineHeight: 0.82
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 80"
  headline:
    fontFamily: "Bricolage Grotesque, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5.4vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 82"
  title:
    fontFamily: "Bricolage Grotesque, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.4rem)"
    fontWeight: 700
    lineHeight: 1.02
  numeral:
    fontFamily: "Bricolage Grotesque, Arial Narrow, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0.04em"
    textTransform: uppercase
rounded:
  frame: "2px–4px"
  arch: "999px 999px 0 0 / 260px 260px 0 0"
  full: "9999px"
spacing:
  gutter: "1.5rem"
  section-y-mobile: "6rem"
  section-y: "9rem"
  container: "90rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ground}"
    rounded: "{rounded.full}"
    padding: "6px 6px 6px 22px"
  button-ghost:
    borderColor: "rgb(238 233 225 / 0.4)"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
  button-ink:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
  nav-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ground}"
    rounded: "4px"
---

# Design System: Rayofshola

## Overview

A night-time event, filmed on a phone and cut as one take. The page is near-black so the reels carry the colour; one coral accent marks the main action. Every section turns into the next instead of appearing: bars become the arch, the arch's frame becomes the full-bleed statement, a reel band rises from below, the process lands word by word, and the last frame shows through the letters of "Let's create", each line uncovered by a paper block with a coral tail.

Sources and the device list: `docs/REFERENCES.md`. The approved prototype: `.impeccable/mocks/proto/home.html`.

## Colors

- **Ground** `#0a0908`: the page. Never a colour field.
- **Raise** `#151311`: package cards and the coverage options; the only surface lift on the ground.
- **Paper** `#eee9e1`: text, and the few light surfaces (nav card, popular package, booking receipt, "Mobile content creator").
- **Soft** `#c9c2b8` / **Mute** `#8f8880`: body under a heading / labels (5.9:1 on ground).
- **Accent** `#ff5a3c`: the primary button, the last word of a headline, the marker triangles, the focus ring. **Accent-ink** `#b3361f` is the same coral as small text on paper, and the focus ring on paper surfaces (`--ring`).
- **Light mode** (`[data-theme='light']` in `tokens.css`): ground and paper swap roles; `.keep-dark` pins text over footage to the dark values.
- **Footage**: placeholder frames (`.frame.t1`–`.t6`) are moving event light, labelled "Reel soon", until real reels replace them. They are the only gradients on the site.

### Named Rules

- **The footage is the colour.** No drenched sections, no pattern fills.
- **One coral word.** At most one accented phrase per heading; the coral button is the loudest thing on screen.

## Typography

- **Display: Bricolage Grotesque** (self-hosted, trimmed to wght 500–800 and wdth 75–100). Set narrow (`wdth` 75–85), heavy, uppercase, tight.
- **Body: Schibsted Grotesk.**
- **Labels: Fragment Mono**, 11px uppercase: timecodes, counts, lists, metadata. Never paragraphs.

### Hierarchy

Huge or tiny, little in between: the hero line and the process stack fill the width; everything else is a headline (≤5.5rem), a title, body, or an 11px label.

### Named Rules

- **The hero line never touches the arch.** Its size formula keeps "CAPTURE." clear of the arch's left edge at every width.

## Layout

Full-bleed sections with 24px gutters; content blocks cap at 90rem. The nav is a fixed card top-left with the live Edinburgh clock top-right. The hero, work band and process stack are 100svh scenes pinned with ScrollTrigger.

## Motion

- **Intro** (once per visit, home only): ten bars fill bottom-up with a 000→100 counter, thicken, burst; the arch opens. A CSS safety fade removes it if the app never starts.
- **Arch → full bleed**: the arch scrubs to the full viewport, the side lists slide out, the film strip slows.
- **Statement**: words light up as you read; the frame settles from 1.15 scale.
- **Work band**: reels rise from below, then the band runs left with the scroll.
- **Process**: each line rises into place; the last in coral.
- **Hovers**: letter roll on links and buttons; button fill spreads from the pointer's entry point and the arrow swaps; pixel-block break and scramble-decode title on reels; bracket CTA fill with a blinking cursor block.
- **Pause motion** (WCAG 2.2.2): the nav's pause button holds the film strip, placeholder light, grain and reel videos; saved as `ros-motion`.
- **Glint**: the logo's o is the brand mark. Coral glint full stops appear only in the process lines; the footer carries a static lens and a big static stop after "create".
- **Reduced motion**: no intro, no Lenis, no pins or scrubs; the work band becomes a horizontal scroller; hovers swap instantly.

## Elevation & Depth

Depth comes from the footage and the grain overlay, not shadows. Light surfaces on the ground get one soft drop (`0 12–24px 30–50px -14px rgb(0 0 0 / .6–.7)`).

## Shapes

Frames and cards: 2–4px corners. Buttons: full pill with a round arrow chip. The hero window is an arch.

## Components

### Buttons

`ButtonLink` / `Button` (`src/components/Button.tsx`): one split button everywhere, a pill plus a stand-alone 52px circle 8px apart. Variants `pri` (coral), `ghost` (outline on ground), `ink` (on paper), `outline` (outline on paper). Hover: the right circle folds, its twin enters from the left, the pill takes the circle's colour, the label rolls. Press scales to 0.96. Builder add-ons: the stepper number rolls up on +, down on − (300ms in, 150ms out); the checkbox fills and draws its tick (reduced motion: cross-fade, tick appears at once). `split-in` (hero CTAs, package CTAs, both "Book a shoot" buttons): at rest one rounded surface with the circle inset 6px on the right; hover separates it into the split button (right circle folds, full-size twin in on the left, 8px apart, arrow turns ↗, pill keeps its colours). Same width in both states, so neighbours never shift. Builder send buttons (`SendPill`): one pill each, no circle; on hover a coral badge pops in at the left and the label slides 16px. WhatsApp: a chat bubble types, then ✓✓. Email: a letter drops into an envelope, the flap folds shut. Reduced motion: the end state fades in. `short` gives a fallback label for narrow pills (package CTAs, container query). `CallLink` ("Swipe to book a call", WhatsApp): iPhone-style slide to answer. Drag the ground circle across the paper pill (its fill trails, chevrons run, the label fades); past 85% it opens the link, short of that it springs back. A tap only nudges it; Enter still follows the link, and the WhatsApp link beside it is the tap path (WCAG 2.5.7). No press scale while dragging. Hover styles apply only on hover-capable pointers (`.can-hover`, set before first paint).

### Navigation

Paper nav card, centred: the logo (`Logo.tsx`: coral-ink S symbol + ink wordmark whose two o's are glint eyes that watch the pointer), a pause/play motion button and the sun/moon theme switch, roll links with a coral marker and superscript counts, `[ Book a shoot █ ]` bracket CTA. Past 120px of scroll the card folds into a pill (logo + menu button, after sunday.ai); the button opens it into a menu card (big display links, a window onto /work, the descriptor) over a dimmed page. Escape, a link or scrolling away closes it.

### Best of both (Why)

The videographer's film and the creator's feed as two placeholder frames, 16:9 and 9:16, at one shared height (columns 256fr : 81fr), so the shapes make the point. The 9:16 frame takes her first real reel once there is one. Heading and the FAQ line sit in the FAQ's 4-column slot, bottom-aligned with the captions; on phones the film runs full width and the feed sits beside its caption.

### Reel card

9:16 frame, pixel-block hover, decoding title, `01 · Wedding` metadata. Placeholder frames say "Reel soon".

### Inputs

White fields on the paper receipt; 1px ink border, coral-ink focus ring, error text `#9b1c1c`.

## Do's and Don'ts

### Do:

- Let real footage replace every placeholder frame (`scripts/encode.sh`).
- Keep the coral to the primary action and one word per heading.
- Keep labels mono, tiny and true (timecodes, counts, categories).

### Don't:

- Don't bring back colour fields, lace, swatch tags or folds.
- Don't add gradient text, glows, or a second accent.
- Don't use stock or AI footage in the frames.
