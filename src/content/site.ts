// Source of truth: docs/CONTENT.md
export const site = {
  name: 'Rayofshola',
  tagline: 'Capture. Create. Connect.',
  descriptor: 'Event, Wedding & Brand Content Creator · Edinburgh',
  signOff: 'Thank you for supporting a small business.',
  storyLine: 'Your story deserves to be told beautifully.',

  contact: {
    phoneDisplay: '07308486792',
    phoneIntl: '+447308486792',
    whatsapp: 'https://wa.me/447308486792',
    email: 'rayofshola@gmail.com',
    instagram: 'https://instagram.com/rayofshola',
    instagramHandle: '@rayofshola',
  },
  location: { city: 'Edinburgh', travelNote: 'Travel outside Edinburgh: POA' },

  hero: {
    headline: 'Don’t just host the moment. Create content from it.',
    sub: 'Because your event deserves content you can actually enjoy, post and share while the memories are still fresh.',
    short:
      'Reels, TikToks and Stories from your wedding, birthday or brand event, delivered in days.',
    primaryCta: 'Book a shoot',
    secondaryCta: 'See the work',
    // The two lists either side of the hero arch: what you book it for, and what you get.
    occasions: [
      'Weddings',
      'Birthdays',
      'Events',
      'Brands & businesses',
      'Personal occasions',
      'Social media',
    ],
    deliverables: [
      'Reels',
      'TikToks',
      'Stories',
      'Behind the scenes',
      '4K mobile footage',
      'Delivered in 2–7 days',
    ],
  },

  statement: 'Content you can actually enjoy, post and share while the memories are still fresh.',

  reasons: [
    {
      title: 'Social-first content',
      body: 'Vertical Reels, TikTok and Stories made for your phone.',
    },
    {
      title: 'Capture the in-between moments',
      body: 'Behind-the-scenes, guest reactions, details and spontaneous moments.',
    },
    {
      title: 'Quicker turnaround',
      body: 'Get content while the excitement is still fresh, not weeks later.',
    },
    {
      title: 'Discreet & agile',
      body: 'A phone moves naturally through your event and captures authentic moments without a large camera setup.',
    },
    {
      title: 'Trend-ready',
      body: 'Dynamic angles, transitions and current social-media storytelling.',
    },
    {
      title: 'More than the “big moments”',
      body: 'Your entrance matters, but so do the laughs, hugs, dancing, details and little moments you missed.',
    },
  ],

  comparison: {
    traditional: 'Traditional videographer = polished, cinematic keepsake',
    creator: 'Mobile content creator = instant, social-ready memories',
    punchline: 'Best of both? You can have both.',
    // Same words as the FAQ answer to "I already have a videographer".
    note: 'They create the polished keepsake; I create social-ready content you can post while the excitement is still fresh.',
  },

  perfectFor: [
    'Events',
    'Weddings',
    'Birthdays',
    'Brands & Businesses',
    'Content Creation',
    'Social Media',
    'Personal Occasions',
  ],

  includes: [
    'High-quality 4K mobile footage',
    'Professional editing & storytelling',
    'Fast & reliable communication',
    'Content tailored to your brand & audience',
  ],

  process: [
    {
      step: 'Book',
      line: 'You book.',
      when: 'Before',
      body: 'Message with your date and package.',
    },
    {
      step: 'Shoot',
      line: 'I shoot.',
      when: 'On the day',
      body: 'Discreet, on-the-move filming on the day.',
    },
    { step: 'Edit', line: 'I edit.', when: 'After', body: 'Trend-ready vertical edits.' },
    {
      step: 'Deliver',
      line: 'You post.',
      when: '2–7 days',
      body: 'Within 2–7 days, depending on your package.',
    },
  ],

  seo: {
    title: 'Rayofshola: Event & Wedding Content Creator in Edinburgh',
    description:
      'Social-ready Reels, TikToks and Stories from your wedding, birthday or brand event in Edinburgh. 4K mobile content, delivered in days. Packages from £100.',
  },
} as const
