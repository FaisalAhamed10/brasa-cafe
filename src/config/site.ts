/**
 * EDIT ME — every business detail on the site comes from here.
 * `placeholders: true` keeps structured data (Schema.org) switched off until the
 * details below are real and verified. Empty strings hide the matching link/button.
 */
export interface SiteConfig {
  placeholders: boolean; name: string; fullName: string; tagline: string; url: string; currency: string
  address: { line1: string; line2: string; mapsLink: string; mapEmbedUrl: string }
  phone: string; whatsapp: string; email: string; instagram: string; facebook: string
  hours: { days: string; time: string }[]; story: string[]
}

export const site: SiteConfig = {
  placeholders: true,
  name: 'BRASA',
  fullName: 'BRASA Café & Kitchen',
  tagline: 'Fresh ingredients. Bold flavours. Unforgettable moments.',
  url: 'https://faisalahamed10.github.io/brasa-cafe', // your live domain (used for canonical, OG, sitemap)
  currency: '₹',
  address: {
    line1: 'Your street address',
    line2: 'Area, City — PIN',
    mapsLink: '', // e.g. https://maps.app.goo.gl/xxxx
    mapEmbedUrl: '', // Google Maps → Share → Embed a map → copy the src="…" URL
  },
  phone: '', // e.g. '+91 98765 43210'
  whatsapp: '', // digits only with country code, e.g. '919876543210'
  email: '', // e.g. 'hello@yourcafe.com'
  instagram: '', // e.g. 'https://instagram.com/yourcafe'
  facebook: '',
  hours: [
    { days: 'Monday – Friday', time: 'Add opening hours' },
    { days: 'Saturday – Sunday', time: 'Add opening hours' },
  ],
  /** Your real story goes here. Keep it factual — no invented dates or awards. */
  story: [
    'BRASA is built around one idea: food should be made the moment you order it, from ingredients you can actually taste.',
    'Replace these lines with your own story — who started the café, why, and what you care about most.',
  ],
}

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const
