---
name: Rayofshola
description: The site wears the event's colourway, like guests in matching aso-ebi.
colors:
  ground: "#0b6e4f"
  lace: "#e0b44c"
  accent: "#f25c54"
  ink: "#120f0d"
  paper: "#fff4e6"
  birthdays-ground: "#7a1e5c"
  birthdays-lace: "#f2c14e"
  birthdays-accent: "#ff8a3d"
  birthdays-ink: "#160a12"
  birthdays-paper: "#fff2ea"
  brands-ground: "#22307a"
  brands-lace: "#c9d3ff"
  brands-accent: "#ff7a59"
  brands-ink: "#0b0f26"
  brands-paper: "#f4f2ff"
  field: "#ffffff"
  error: "#9b1c1c"
typography:
  display:
    fontFamily: "Unbounded, Arial Black, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 7vw + 0.4rem, 8rem)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Unbounded, Arial Black, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.5vw, 4.5rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Unbounded, Arial Black, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 900
    lineHeight: 1.25
  numeral:
    fontFamily: "Unbounded, Arial Black, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.375
  wordmark:
    fontFamily: "Mrs Saint Delafield, cursive"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  sm: "0.25rem"
  md: "0.375rem"
  full: "9999px"
spacing:
  gutter-mobile: "1.25rem"
  gutter: "2.5rem"
  section-y-mobile: "5rem"
  section-y: "8rem"
  container: "90rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "1rem 1.75rem"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "1rem 1.75rem"
  button-outline:
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "0.875rem 1.5rem"
  pill-toggle:
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "0.5rem 1rem"
    typography: "{typography.label}"
  pill-toggle-colourway-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
  pill-toggle-filter-active:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  swatch-tag:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
  swatch-label:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.625rem"
  package-card:
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "1.75rem"
  package-card-featured:
    backgroundColor: "{colors.lace}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "1.75rem"
  badge:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0.75rem"
  receipt:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "2rem"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 0.875rem"
---

# Design System: Rayofshola

## Overview

**Creative North Star: "Dressed for the Day"**

The site wears the event's colourway the way guests wear matching aso-ebi. Every page is one drenched colour field (the ground), patterned with a faint gold lace, and whole sections take over a single colour role at a time: emerald, then coral, then ink, then gold. Sections meet at a pleated gele-fold edge, like a tied head-wrap, rather than a straight line. Reels hang from strings as fabric swatch tags with paper labels. The visitor can re-dye the whole page by picking Weddings, Birthdays or Brands; the new colour wicks out from where they clicked.

Density is bold and loud at the top (black-weight, wide, uppercase display type stacked edge to edge) and plain underneath (a quiet grotesk for every sentence). Colour does the decorating; there are no gradients, no glass and no glows. Depth is cloth over cloth: a darker under-fold and soft drop shadows under things that hang.

It refuses both the dark full-bleed showreel and the cream stationery card.

**Key Characteristics:**
- Three colourways, five roles each (ground, lace, accent, ink, paper); the page is driven by `data-colourway` on `<html>`.
- One colour role owns each whole section; sections join with a pleated gele fold.
- Gold lace motif at 14% opacity, on ground-coloured regions only.
- Reels hang as 9:16 swatch tags with a string, an eyelet and a paper label, each slightly tilted.
- Ink and paper pill buttons; Unbounded Black uppercase for display, Hanken Grotesk for reading.
- Motion grammar: drape, sway, dye. All of it switches off under reduced motion.

**Future directions (not built, do not treat as system):** pinked or stitched edges on the paper labels; Process steps as beads threaded on the string; denser lace bands at section heads.

## Colors

Saturated festival dyes on a flat field, with a near-black ink and a warm paper for everything that has to be read.

The five roles below use the Weddings values, which are also the `:root` default. Birthdays (plum ground, marigold lace, tangerine accent) and Brands (adire indigo ground, silver lace, signal coral accent) fill the same five roles and are switched as a set, never mixed.

### Primary
- **Aso-Ebi Emerald** (ground): the drenched field. Page background, the Builder and the folded footer. Everything sits on it.

### Secondary
- **Gold Lace** (lace): the lace motif, the second line of the hero headline, sub-headings on ink, the featured package card, the Process band, focus rings, text selection and scrollbar.

### Tertiary
- **Coral Gele** (accent): the "second colour of the day". The "Connect." strip, the Why section, the active colourway pill, the Most popular badge and the first swatch tag. Always a fill with ink on it.

### Neutral
- **Ink** (ink): primary buttons, the Packages and FAQ sections, text on lace and coral, and the darkening mix for the under-fold.
- **Paper** (paper): body text on the ground, secondary buttons, swatch labels, the receipt card and the sticky menu.
- **Field White** (field): form inputs inside the paper receipt only.
- **Error Red** (error): invalid input border and the error message under it, on paper only.

### Named Rules
**The One Colourway Rule.** A page wears one colourway at a time. Roles switch together through the CSS variables (`--cw-*`); never hard-code a colourway's hex in a component.

**The Coral Is A Fill Rule.** Coral never carries text on emerald (about 1.9:1). It is a fill with ink on top, as in the "Connect." strip and the badges.

**The Lace Is Large Rule.** Gold lace as text on the emerald ground is about 3.2:1, so it is used for display and headline sizes only. Body text on the ground is always paper.

## Typography

**Display Font:** Unbounded (with Arial Black, system-ui)
**Body Font:** Hanken Grotesk (with system-ui, -apple-system, Segoe UI)
**Wordmark Font:** Mrs Saint Delafield, placeholder until the new logo arrives

**Character:** A heavy, wide, uppercase display face that shouts like a banner across the venue, paired with a plain, warm grotesk that just tells you the price and the turnaround. All three faces are self-hosted variable WOFF2 with `font-display: swap`.

### Hierarchy
- **Display** (900, clamp(2.6rem, 7vw + 0.4rem, 8rem), 0.88, uppercase): the hero stack only, "Capture. / Create. / Connect.", each line in a different role (paper, lace, ink on a coral strip tilted -1deg).
- **Headline** (900, clamp(2.25rem, 4.5vw, 4.5rem), 0.95, uppercase): every section h2. The closing statement runs larger at clamp(2.5rem, 6vw, 6rem), 0.92.
- **Title** (900, 1.25 to 1.75rem, uppercase): package names, reasons, process steps and fieldset legends.
- **Numeral** (900, 3 to 3.75rem, tight tracking): prices and the live booking total.
- **Body** (400, 1.125rem, 1.625): all reading copy, held to 28 to 60ch. `text-wrap: pretty` on paragraphs and list items.
- **Label** (600, 0.875rem): pills, chips, swatch labels and helper text. Sentence case, no tracking.

### Named Rules
**The Shout And Talk Rule.** Unbounded is for headings, names and numbers only; any full sentence is Hanken Grotesk. Weight 600 is the only emphasis in body copy.

**The Lining Figures Rule.** Numbers use lining figures site-wide (`font-variant-numeric: lining-nums`) so prices line up.

## Layout

A single centred container (max 90rem) with a 1.25rem gutter on phones and 2.5rem from 768px. Section bands are full bleed in their colour; content sits inside the container. Vertical rhythm is 5rem per section on phones and 7 to 8rem from 768px.

The hero is a 12-column grid from 1024px: the headline takes 7 columns (8 from 1280px), the hanging tags and quick-booking card take the rest. From 1024px the hero fills the viewport and the promise, CTAs and the "Packages from" chip are pinned to its bottom edge. Below 1024px everything stacks, headline first.

Grids are deliberately uneven, like things hanging on a line: the Work grid (2, 3, then 6 columns) drops every other tag by 3rem, and the package cards (1, 2, then 4 columns) hang from a shared string, with the featured card dropped lower. The page never scrolls sideways: `overflow-x: clip` on the body, because the hero string and cloth canvas bleed past the edge on purpose.

Breakpoints are Tailwind's defaults: 640, 768, 1024, 1280px.

## Elevation & Depth

Flat colour, layered like cloth. There are no gradients and no tinted glass. Depth comes from two things: the gele fold's under-layer (the same colour mixed 28% towards ink) peeking out above the front layer, and soft, low drop shadows under objects that hang or sit on top of the cloth (swatch tags, the paper cards and the sticky button).

### Shadow Vocabulary
- **Hanging tag** (`box-shadow: 0 18px 40px -12px rgb(0 0 0 / 0.45)`): swatch tags and the hero's quick-booking card.
- **Lifted card** (`box-shadow: 0 24px 50px -18px rgb(0 0 0 / 0.55)`): the booking receipt. The featured package uses the same shape at 0.7 opacity because it sits on ink.
- **Floating button** (`box-shadow: 0 14px 32px -10px rgb(0 0 0 / 0.55)`): the sticky Book a shoot button.

### Named Rules
**The Cloth Not Glass Rule.** Depth is always fabric over fabric: an under-fold or a soft drop shadow. No blur, no glow, no hard offset shadow.

## Shapes

Rounded fully on anything you tap (pills), barely rounded on cloth and paper (6px on tags and cards, 4px on labels, badges and inputs). The signature silhouette is the gele fold: an SVG of two pleated layers, 40px tall on phones and 80px from 768px, that rises into the section above; consecutive folds alternate direction with a horizontal flip. Swatch tags hang from a 1px string with a 14px eyelet ring, tilted between -3 and +3 degrees. The lace is a single 64px repeating mask tile (`/lace.svg`).

## Components

### Buttons
Confident pills that lift a little on hover.
- **Shape:** fully round (9999px).
- **Primary:** ink fill, paper text, 1rem by 1.75rem, 1.125rem semibold. "Book a shoot" everywhere, always ink.
- **Secondary:** paper fill, ink text, same size. "See the work", the WhatsApp number.
- **Outline:** 2px paper border at 70%, no fill; used for the "Packages from" chip. Border goes full paper on hover.
- **Hover:** lift by 2px (`translateY(-0.125rem)`), no colour change.
- **Focus:** 3px lace outline, 3px offset, everywhere.

### Chips (pill toggles)
- **Style:** 2px paper border at 80%, label type, 0.5rem by 1rem.
- **Colourway toggle, pressed:** coral fill, ink text. **Work filter, pressed:** paper fill, ink text. State is `aria-pressed`.

### Cards / Containers
- **Package card:** 6px radius, 1.75rem padding, 2px paper border at 25% on ink. Rows split by a 1px rule at 20% of the text colour. A 1px string drops from the shared line above each card.
- **Featured package:** lace fill, ink text, dropped 1.5rem lower, lifted-card shadow, coral "Most popular" badge tilted -2deg across its top edge.
- **Receipt and quick-booking card:** paper fill, ink text, 6px radius, 1.5 to 2rem padding. The receipt sticks to the top on desktop.

### Inputs / Fields
- **Style:** white field, 2px ink border at 25%, 4px radius, 0.75rem by 0.875rem.
- **Focus:** border goes full ink.
- **Error:** border and message in error red, with `aria-invalid`.
- **Coverage options:** whole-row radio cards with a 2px paper border at 40%; checked turns paper fill with ink text. In the hero card the hours are a segmented ink pill.

### Navigation
Wordmark top-left (the placeholder script logo; its small lace spark belongs to that placeholder, not a reusable motif), three semibold text links that underline on hover (hidden below 768px), and an ink "Book a shoot" pill at the end. Once the hero leaves view, a sticky ink "Book a shoot" button appears bottom-right (full width on phones) and opens a paper menu of WhatsApp, Email, Instagram and Build your package; it hides again when the Builder is on screen.

### Swatch Tag (signature)
A reel hung like a fabric swatch: a 1px paper string, a 9:16 panel in coral, lace or ink with a 6px radius and the hanging-tag shadow, a paper eyelet ring, and a paper label pinned inside the bottom edge in label type. Until a real reel exists, the panel shows the lace motif at 30% and the label reads "… · reel coming soon". In the hero, on capable devices, one lazy WebGL cloth scene draws the tags as swaying cloth; the DOM tags stay for screen readers and as the fallback.

### Gele Fold (signature)
The section divider: two pleated SVG layers, front in the section's colour, under-fold the same colour mixed with ink. Every coloured band (Why, Packages, Builder, Process, FAQ, and the footer when it follows a coloured band, as on the home page) opens with one. On plain ground-only pages the footer sits in the page's lace with no fold.

## Do's and Don'ts

### Do:
- **Do** drive every colour through the five `--cw-*` roles so a colourway switch re-dyes the whole page.
- **Do** give each section one colour role for its whole band and open it with a gele fold, flipping direction from the fold before.
- **Do** put coral and lace text only where the contrast holds: coral as a fill under ink, lace text at headline size or larger on the ground, paper for body on the ground.
- **Do** show reels as hanging swatch tags with paper labels, tilted a few degrees.
- **Do** keep the lace to its 64px tile at 14% opacity on ground-coloured regions.
- **Do** keep motion to drape (`cubic-bezier(0.22, 1, 0.36, 1)`), sway (6s, ±1.5deg) and the dye wick (900ms, `cubic-bezier(0.65, 0, 0.35, 1)`), and only the dye runs when the visitor switches colourway, never on first paint.
- **Do** honour reduced motion fully: no Lenis smooth scroll, no WebGL, no sway, no dye sweep; colourway switches are instant.
- **Do** keep one WebGL scene, lazy-loaded after page load and idle, only on capable devices, with the DOM tags as the fallback.
- **Do** keep the logo in `src/components/Logo.tsx` as a placeholder until the new mark arrives.

### Don't:
- **Don't** put coral text on emerald.
- **Don't** use gradients, glass, glows or hard offset shadows; depth is the under-fold and soft drop shadows.
- **Don't** mix roles from two colourways on one page.
- **Don't** use stock or AI-generated footage in a swatch; an empty tag shows lace and says the reel is coming.
- **Don't** invent proof. The testimonials section renders nothing until real client words exist.
- **Don't** fall back to a dark full-bleed showreel or a cream stationery card.
