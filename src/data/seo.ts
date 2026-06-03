import { profile } from './profile'

export const seo = {
  title: `${profile.name} — AI Engineer & Full Stack Developer`,
  description:
    'Premium portfolio of Sureshkumar M — AI & Data Science student, full stack developer, and competitive programmer building intelligent systems and scalable web products.',
  url: 'https://sureshkumar.dev',
  image: 'https://sureshkumar.dev/og-image.png',
  twitterHandle: '@sureshkumar',
} as const

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.roles.join(', '),
  description: profile.tagline,
  url: seo.url,
  sameAs: [profile.linkedin, profile.github],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: profile.education.institution,
  },
  knowsAbout: [
    'Artificial Intelligence',
    'Data Science',
    'Full Stack Development',
    'Competitive Programming',
  ],
}
