# Sureshkumar M — Premium Portfolio

A premium personal portfolio built with React, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis, and React Three Fiber.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- GSAP + ScrollTrigger
- Lenis smooth scroll
- React Three Fiber (hero visual)
- Lucide Icons

## Getting Started

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Content Updates

All content lives in `src/data/`:

| File | Content |
|------|---------|
| `profile.ts` | Name, roles, education, links |
| `metrics.ts` | Impact statistics |
| `timeline.ts` | About timeline |
| `projects.ts` | Project showcases |
| `skills.ts` | Tech stack categories |
| `achievements.ts` | Awards and events |
| `codingPlatforms.ts` | Coding journey nodes |
| `contact.ts` | Contact section |
| `seo.ts` | SEO and structured data |

## Project Structure

```
src/
├── components/   # Reusable UI
├── sections/     # Page sections
├── animations/   # GSAP & motion variants
├── hooks/        # Lenis, reduced motion, etc.
├── data/         # Centralized content
├── constants/    # Colors, navigation
├── lib/          # Utilities
└── pages/        # Page compositions
```

## Customization

1. Update contact links in `src/data/profile.ts`
2. Add your photo as `public/profile.jpg` (or update `profileImage` in `profile.ts` for `.png` / `.webp`)
3. Replace `public/resume.pdf` with your resume
3. Update project URLs in `src/data/projects.ts`
4. Adjust SEO in `src/data/seo.ts` and `index.html`
