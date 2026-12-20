/**
 * Central site configuration.
 * Fill in real business details here — the UI renders honest states
 * when values are empty (no fake emails, links or socials).
 */
export const site = {
  name: 'ahsaan.',
  tagline: 'digital, made meaningful.',
  studio: 'Independent software & digital studio',
  location: 'Pakistan · Worldwide',
  availability: 'Available for select projects',
  disciplines: 'Strategy · Design · Engineering',

  /** Official contact email. Leave empty to show the configuration state. */
  email: '',
  /** Social URLs. Empty strings are not rendered. */
  socials: {
    linkedin: '',
    instagram: '',
    github: '',
  },
} as const;

export const navLinks = [
  { id: 'studio', label: 'Studio', href: '#studio' },
  { id: 'services', label: 'What we do', href: '#services' },
  { id: 'approach', label: 'Our approach', href: '#approach' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const serviceOptions = [
  'AI & Intelligent Systems',
  'Custom Business Software',
  'Websites & Digital Products',
  'Mobile Applications',
  'Cloud & Integrations',
  'Product Design & Strategy',
  'Not sure yet',
  'Other',
] as const;

export const budgetOptions = [
  'Under $2,500',
  '$2,500–$10,000',
  '$10,000–$25,000',
  '$25,000+',
  "Let's discuss",
] as const;
