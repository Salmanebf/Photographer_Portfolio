/**
 * SITE CONFIG — easy edits for non-developers
 *
 * Change the brand color, name, contact info, and copy here. Anything edited
 * in the Sanity Studio (/admin/studio) takes priority over this file at runtime.
 *
 * Logo & images: drop new files into /public/images/ and update the paths below.
 * Brand color: any hex value works — it propagates to all "gold" accents site-wide.
 */

export type SiteConfig = typeof siteConfig

export const siteConfig = {
  /* === BRAND === */
  brand: {
    name: 'Alex Rivera',
    discipline: 'Documentary',
    /** Site-wide accent color — any hex */
    color: '#c9a96e',
    /** Logo monogram shown in nav + footer (2 letters works best) */
    logoMark: 'AR',
    /** Optional logo image (path under /public). When set, replaces the monogram. */
    logoImage: '' as string,
  },

  /* === SEO === */
  seo: {
    title: 'Alex Rivera — Documentary Filmmaker & Visual Storyteller',
    description:
      'Documentary filmmaker telling stories that illuminate the human condition. Cultural heritage, environmental, and social impact documentaries.',
    keywords: [
      'documentary filmmaker',
      'cinematographer',
      'documentary director',
      'cultural heritage',
      'environmental documentary',
    ],
    /** Used by sitemap + canonical URLs */
    siteUrl: 'https://alexrivera.film',
    ogImage: '/images/hero-doc.png',
  },

  /* === HERO === */
  hero: {
    headline: 'Films that speak louder than words',
    tagline:
      'Telling stories that illuminate the human condition. Documenting cultures, uncovering truths, revealing the extraordinary.',
    /** Optional background picture (set in the Studio). Empty = the default dark background. */
    image: '' as string,
  },

  /* === ABOUT === */
  about: {
    quote: {
      first:
        "The documentary is the most honest form of filmmaking — you don't invent the truth,",
      accent: ' you uncover it.',
    },
    image: '/images/about-doc.png',
    paragraphs: [
      "I'm Alex Rivera, a documentary filmmaker dedicated to telling stories that illuminate the human condition and inspire change.",
      'My work takes me to the farthest corners of the globe — from Arctic ice sheets to Amazonian villages, from bustling urban gardens to quiet artisan workshops. I believe documentary film is the most powerful medium we have for building empathy and understanding across cultures.',
      'Every documentary I create begins with a question, not an answer. I approach each story with humility, letting the subjects guide the narrative. The result is cinema that feels authentic, intimate, and deeply human.',
    ],
    tools: [
      'Cinematic Vérité',
      'Observational',
      'Participatory',
      'ARRI Alexa Mini',
      'DaVinci Resolve',
      'DJI Inspire 3',
      'Immersive Sound',
      'Multi-year Projects',
    ],
  },

  /* === CONTACT === */
  contact: {
    email: 'hello@alexrivera.film',
    location: 'Los Angeles, California',
    responseTime: 'Within 24 hours',
    studioHours:
      'Monday – Friday, 9am – 6pm PST. In the field globally — replies may take longer during shoots.',
    isAvailable: true,
    availabilityYear: 2026,
    socials: {
      instagram: '',
      vimeo: '',
      letterboxd: '',
      twitter: '',
    },
  },

  /* === RECOGNITION — the scrolling band of REAL selections/awards/press only. Empty = the band is hidden === */
  recognitions: [] as string[],

  /* === PROCESS — how a commission works (home chapter + the Process page) === */
  process: [
    {
      title: 'A first conversation',
      description:
        'You tell me the story, who the film is for and roughly when you need it. A call or a coffee — free, and no commitment.',
    },
    {
      title: 'A written proposal',
      description:
        'Within a week: the approach, the format, a shooting plan, the schedule and a fixed price. Nothing starts until you agree.',
    },
    {
      title: 'Filming',
      description:
        'Mostly observational: time with the people, in their places, at their pace. Interviews when they serve the story.',
    },
    {
      title: 'Edit and your feedback',
      description:
        'You see a first cut, then a refined one. Two rounds of changes are included; the film is finished with grading and a sound mix.',
    },
    {
      title: 'Delivery',
      description:
        'The film and its short versions, in every format you need — and a private screening link if the film is not meant to be public.',
    },
  ],

  /* === FAQ — questions clients ask (empty = hidden) === */
  faq: [
    {
      question: 'How long does a film take?',
      answer:
        'Usually four to eight weeks from the first conversation to delivery for a short film; longer portraits and family films are planned together.',
    },
    {
      question: 'Do you travel?',
      answer: 'Yes. Travel is planned and priced in the proposal, so there are no surprises.',
    },
    {
      question: 'Who owns the film?',
      answer:
        'You receive the right to use the film as agreed in the proposal; I keep the right to show it in my portfolio only if you say yes.',
    },
    {
      question: 'Can a family film stay private?',
      answer: 'Always. Private films are never published — you get a private link and the files to keep.',
    },
  ],

  /* === FOOTER === */
  footer: {
    tagline:
      'Documentary films for companies, artists and families — stories told in their own words.',
  },
} as const
