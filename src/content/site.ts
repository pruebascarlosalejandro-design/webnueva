// ============================================================================
// SURÍ FURNISHING & DESIGN — content source of truth
// Every string here is transcribed from the real site export
// (content/*.md). No invented marketing copy. Structure & order preserved
// from the original 8-page Squarespace site. Craft/spec notes added are
// factual framing of the existing services, not fabricated claims.
// ============================================================================

export const business = {
  name: 'Surí',
  fullName: 'Surí Furnishing & Design',
  tagline: 'Curated Furnishing for Premium Spaces',
  location: 'Guanacaste, Costa Rica',
  email: 'studio@surifurnishing.com',
  whatsappDisplay: '(506) 8540 0310',
  whatsappHref: 'https://wa.me/50685400310',
  instagram: 'https://www.instagram.com/surifurnishing',
  // ⚠ Live site points Facebook at a placeholder (facebook.com/squarespace).
  // Left null until a real URL is provided — do not ship the placeholder.
  facebook: null as string | null,
  founded: 1970, // "established over five decades ago"
} as const;

export const nav = [
  { label: 'Rhythm', href: '/surifurniturecollections' },
  { label: 'Projects', href: '/work' },
  { label: 'Process', href: '/services' },
  { label: 'About / Suri', href: '/about' },
  { label: 'Contact', href: '/contact-us' },
  { label: 'FAQ', href: '/faq' },
] as const;

// Three core service pillars — reused on Home + Furnishing Solutions.
export const pillars = [
  {
    id: 'collections',
    index: '01',
    title: 'Furniture Collections',
    blurb:
      'Imported and curated furniture collections for premium residential and hospitality spaces.',
    href: '/surifurniturecollections',
  },
  {
    id: 'turnkey',
    index: '02',
    title: 'Turnkey Furnishing',
    blurb:
      'End-to-end furnishing coordination, procurement, installation, and styling.',
    href: '/turnkey-furnishing',
  },
  {
    id: 'atelier',
    index: '03',
    title: 'Atelier & Custom Pieces',
    blurb:
      'Select custom-made furniture and statement pieces crafted for unique spaces.',
    href: '/our-services',
  },
] as const;

export const home = {
  hero: {
    eyebrow: 'Furnishing · Turnkey · Atelier',
    title: 'Curated Furnishing for Premium Spaces',
    lede: 'Curated collections, turnkey execution, and custom craftsmanship under one unified vision.',
    cta: { label: 'Start a Project', href: 'mailto:studio@surifurnishing.com' },
  },
  intro: {
    eyebrow: 'The Studio',
    paragraphs: [
      'Surí Furnishing & Design delivers curated furnishing solutions for refined residential, vacation rental, and investment properties.',
      'Through furniture sourcing, custom-made pieces, and turnkey execution, we transform finished properties into cohesive, fully furnished spaces.',
    ],
  },
  approach: {
    eyebrow: 'Our Approach',
    headline: 'Every project begins with a conversation.',
    body: 'We take the time to understand your space, needs, and vision — translating them into tailored design and execution.',
  },
  testimonials: {
    eyebrow: 'Selected Client Feedback',
    items: [
      {
        quote:
          'I am a developer and home builder in Costa Rica for over 25 years. Patricia and Carlos Torres with Surí furniture have built beautiful custom furniture for our high-end homes as well as our hotel. We have been doing business with them for over 20 years; they continue to build quality furniture at an affordable price. I would definitely recommend them for your upcoming home or business.',
        name: 'Kendal Sanborn',
        role: 'Real Estate Developer, Guanacaste',
      },
      {
        quote:
          'Patricia and her family have always given us excellent and personalized service in all they have done for us. They produce high-quality furniture that fits perfectly in the houses we have built. It is always attractive and style-appropriate, and a much better option than retail shopping. My partner and I highly recommend them.',
        name: 'David Ogletree',
        role: 'Lomas Del Mar, Guanacaste',
      },
      {
        quote:
          'We have known Patricia and Carlos for 25+ years. The handmade and uniquely designed furniture fits our home perfectly and I love the wood! We could not be more pleased, even after all these years!',
        name: 'Diane Sherman',
        role: 'Villas Congas, Guanacaste',
      },
    ],
  },
  startProject: {
    eyebrow: 'Start a Project',
    body: "We collaborate with clients to create thoughtful, well-crafted spaces. Share a few details about your project and we'll take it from there.",
  },
} as const;

export const about = {
  eyebrow: 'Crafted Through Generations',
  title: 'Our Story',
  story: [
    'Surí was established over five decades ago by woodworker José Antonio Torres as a modest workshop dedicated to fine craftsmanship and client relationships.',
    "The original artisan operation grew across generations into a respected furnishing and design enterprise, serving Costa Rica's upscale residential and hospitality sectors for more than thirty years.",
    'The company’s core values have persisted throughout its history: each undertaking receives individualized care, meticulous attention, and sustained partnership with clients.',
    'Many partnerships from early decades remain active today, demonstrating the commitment to reliability and tailored service that characterizes Surí.',
    'A younger generation now leads the company forward, transforming Surí into a modern furnishing studio that unites selected product lines, full-service furnishing solutions, and bespoke manufacturing for contemporary design needs.',
  ],
  // Factual markers drawn from the story — used as an editorial stat rail.
  markers: [
    { value: '50+', label: 'Years of craftsmanship' },
    { value: '3', label: 'Generations of makers' },
    { value: '30+', label: 'Years furnishing Costa Rica' },
  ],
} as const;

export const services = {
  hero: {
    eyebrow: 'Furnishing Solutions',
    title: 'We furnish premium spaces.',
    lede: 'From curated collections to complete furnishing execution, we transform finished properties into exceptional spaces ready to live in or operate.',
  },
} as const;

export const atelier = {
  hero: {
    eyebrow: 'The Atelier',
    title: 'Custom-made furniture and statement pieces crafted for exceptional spaces.',
    lede: 'Rooted in 50 years of craftsmanship tradition.',
    body: "The Atelier represents Surí's most exclusive and custom furnishing capability, where select pieces are designed and crafted specifically for unique spaces.",
  },
  featured: {
    eyebrow: 'Featured Pieces',
    headline: 'Crafted for distinctive spaces.',
  },
  process: {
    eyebrow: 'Our Process',
    steps: [
      {
        index: '01',
        title: 'Concept',
        body: 'We start by understanding your space, needs, and vision.',
      },
      {
        index: '02',
        title: 'Material Selection',
        body: 'Carefully selected materials that ensure beauty and durability.',
      },
      {
        index: '03',
        title: 'Craftsmanship',
        body: 'Expert craftsmanship bringing each detail to life with precision.',
      },
      {
        index: '04',
        title: 'Final Piece',
        body: 'A unique piece, created exclusively for your space.',
      },
    ],
  },
} as const;

export const turnkey = {
  hero: {
    eyebrow: 'Turnkey Furnishing',
    title: 'We transform completed properties into fully furnished, market-ready spaces.',
    lede: 'More than furniture, a complete solution.',
    body: 'We partner with developers, investors, hospitality operators, and property managers to simplify the furnishing process while elevating the value and experience of each property.',
    kicker: 'A seamless experience from start to finish.',
  },
  audiences: {
    eyebrow: 'Who We Work With',
    headline: 'Strategic furnishing solutions for visionaries and operators.',
    items: [
      {
        title: 'Developers',
        body: 'We help bring your projects to life with efficient, high-quality furnishing solutions.',
      },
      {
        title: 'Property Managers',
        body: 'We furnish and prepare properties for optimal performance and guest satisfaction.',
      },
      {
        title: 'Hospitality Operators',
        body: 'We create memorable guest experiences with durable, beautiful furnishings.',
      },
      {
        title: 'Real Estate Investors',
        body: 'We transform properties into market-ready assets that generate returns.',
      },
      {
        title: 'Homeowners',
        body: 'We design and furnish homes that reflect your style and enhance your lifestyle.',
      },
    ],
  },
} as const;

export const collections = {
  eyebrow: 'Furniture Collections',
  title: 'A curated visual index.',
  lede: 'Imported and curated furniture collections for premium residential and hospitality spaces. Browse the pieces — enquire for availability and sourcing.',
} as const;

export const contact = {
  eyebrow: 'Start a Project',
  title: "Let's furnish something lasting.",
  lede: 'Tell us about your space, your timeline, and how you intend to use it. Every project begins with a conversation.',
} as const;
