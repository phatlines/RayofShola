# Content: single source of truth

Sources: the Canva rate card (DAHVfEY4Iz0) and the promo flyer (DAHWwXMbBPY). This file maps to `src/content/*.ts`.
⚠️ Prices and packages below are owner-approved. Do not edit them without the owner.

## Brand

- Name: **Rayofshola ✦**
- Taglines: "Capture. Create. Connect." · "Your story deserves to be told beautifully."
- Descriptor: Event, Wedding & Brand Content Creator · Edinburgh
- Sign-off: "Thank you for supporting a small business."

## Contact

- WhatsApp / phone: 07308486792 → `+447308486792`
- Email: rayofshola@gmail.com
- Instagram: @rayofshola → https://instagram.com/rayofshola
- Based in Edinburgh. Travel outside Edinburgh: POA.

## Hero

- Headline: "Don't just host the moment. Create content from it."
- Sub: "Because your event deserves content you can actually enjoy, post and share while the memories are still fresh."
- Short sub (hero, beside the CTAs): "Reels, TikToks and Stories from your wedding, birthday or brand event, delivered in days."
- Primary CTA: **Book a shoot**. Secondary CTA: See the work.
- Side lists either side of the arch (drawn from "Perfect for" and "What's included"):
  - Occasions: Weddings · Birthdays · Events · Brands & businesses · Personal occasions · Social media
  - Deliverables: Reels · TikToks · Stories · Behind the scenes · 4K mobile footage · Delivered in 2–7 days
- Statement (full-bleed frame, trimmed from the sub): "Content you can actually enjoy, post and share while the memories are still fresh."

## Why a content creator: 6 reasons (in this order)

1. **Social-first content**: vertical Reels, TikTok and Stories made for your phone.
2. **Capture the in-between moments**: behind-the-scenes, guest reactions, details and spontaneous moments.
3. **Quicker turnaround**: get content while the excitement is still fresh, not weeks later.
4. **Discreet & agile**: a phone moves naturally through your event and captures authentic moments without a large camera setup.
5. **Trend-ready**: dynamic angles, transitions and current social-media storytelling.
6. **More than the "big moments"**: your entrance matters, but so do the laughs, hugs, dancing, details and little moments you missed.

## Comparison

- Traditional videographer = polished, cinematic keepsake
- Mobile content creator = instant, social-ready memories
- **Best of both? You can have both.**

## Perfect for

Events · Weddings · Birthdays · Brands & Businesses · Content Creation · Social Media · Personal Occasions

## Packages

"Simple. Transparent. Tailored for You."

| id          | Name          | Price (GBP) | Coverage        | Edited videos | Length | Delivery | For                                | Flag         |
| ----------- | ------------- | ----------- | --------------- | ------------- | ------ | -------- | ---------------------------------- | ------------ |
| short-sweet | Short & Sweet | 100         | Up to 2 hours   | 1             | 30–60s | 2–3 days | Small moments or quick content     |              |
| essential   | The Essential | 180         | Up to 4 hours   | 2             | 30–90s | 3–4 days | Events, mini events                |              |
| standard    | The Standard  | 250         | Up to 4–5 hours | 3             | 30–90s | 4–5 days | Events, businesses & launches      | Most Popular |
| premium     | The Premium   | 400         | Up to 8 hours   | 4–5           | 30–90s | 5–7 days | Full-day events & premium projects |              |

## Add-ons

| id          | Name                       | Price    |
| ----------- | -------------------------- | -------- |
| extra-hour  | Additional hour            | £40      |
| raw-footage | Raw footage                | £30      |
| extra-video | Extra edited video         | £30 each |
| travel      | Travel (outside Edinburgh) | POA      |

The builder adds up numeric add-ons. Travel shows "POA, we'll confirm" and is never priced.

## Every package includes

- High-quality 4K mobile footage
- Professional editing & storytelling
- Fast & reliable communication
- Content tailored to your brand & audience

## Process

1. **Book**: message with your date and package.
2. **Shoot**: discreet, on-the-move filming on the day.
3. **Edit**: trend-ready vertical edits.
4. **Deliver**: within 2–7 days, depending on the package.

On the home page the four steps read as one line each: You book. / I shoot. / I edit. / You post.

## Booking message template (WhatsApp / email)

```
Hi Rayofshola! I'd like to book {package} (£{total}{+ travel POA}).
Date: {date} · Event: {eventType}
Add-ons: {addons}
Name: {name}
{message}
```

## FAQ (draft; ⚠️ = owner must confirm before launch)

- **I already have a videographer. Do I need you too?** You can have both. They create the polished keepsake; I create social-ready content you can post while the excitement is still fresh.
- **How fast will I get my videos?** 2–7 days depending on your package (see packages).
- **Do you travel outside Edinburgh?** Yes. Travel is priced on request.
- **Can I get the raw footage?** Yes, as a £30 add-on.
- **Do you need a deposit to secure my date?** ⚠️ TODO(content)
- **What's your cancellation policy?** ⚠️ TODO(content)
- **How far ahead should I book?** ⚠️ TODO(content)

## Reels (to fill once footage arrives)

`src/content/reels.ts`, one entry per clip: `{ slug, title, category: 'event'|'wedding'|'birthday'|'brand', description (alt/a11y), poster, mp4, webm }`. TODO(asset).

## Testimonials (real only)

`src/content/testimonials.ts`, one entry per quote: `{ quote, name, eventType, permission: true }`. TODO(content): owner to supply.

## Privacy (/privacy)

Mirrors `src/pages/Privacy.tsx`. Facts only, about what the site does today.

- **What you share:** name, event date, event type, an optional message (plus a reply email/phone when `VITE_FORM_ENDPOINT` is set), and the package and extras picked.
- **Where it goes:** with no endpoint, the form stores nothing and opens WhatsApp or the email app pre-filled; nothing is sent until the visitor presses send. With an endpoint, it goes to the owner through a form service. ⚠️ TODO(content): name the service.
- **What it's used for:** replying, checking availability, quoting and planning the shoot.
- **Cookies and tracking:** none. No analytics, ads or tracking cookies; fonts are self-hosted.
- **Your details:** ask any time to see, correct or delete them, at rayofshola@gmail.com.
- ⚠️ TODO(content): retention period (owner to confirm).
