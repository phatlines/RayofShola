// Source: docs/CONTENT.md. `todo: true` = owner must confirm before launch; hidden from the build until answered.
export type Faq = { q: string; a: string; todo?: true }

export const faq: Faq[] = [
  {
    q: 'I already have a videographer. Do I need you too?',
    a: 'You can have both. They create the polished keepsake; I create social-ready content you can post while the excitement is still fresh.',
  },
  {
    q: 'How fast will I get my videos?',
    a: '2–7 days depending on your package.',
  },
  { q: 'Do you travel outside Edinburgh?', a: 'Yes. Travel is priced on request.' },
  { q: 'Can I get the raw footage?', a: 'Yes, as a £30 add-on.' },
  { q: 'Do you need a deposit to secure my date?', a: 'TODO(content)', todo: true },
  { q: "What's your cancellation policy?", a: 'TODO(content)', todo: true },
  { q: 'How far ahead should I book?', a: 'TODO(content)', todo: true },
]
