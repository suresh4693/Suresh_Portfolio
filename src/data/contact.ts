import { profile } from './profile'

export const contact = {
  headline: "Let's build something meaningful.",
  subheadline:
    'Open to internships, collaborations, and conversations about products, AI, and competitive programming.',
  cta: 'Start a conversation',
  links: [
    {
      id: 'email',
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'sureshkumar',
      href: profile.linkedin,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'sureshkumar',
      href: profile.github,
    },
    {
      id: 'location',
      label: 'Location',
      value: profile.location,
      href: null,
    },
  ],
} as const
