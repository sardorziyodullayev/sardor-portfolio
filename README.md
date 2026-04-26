# Sardor Ziyodullayev — Portfolio

Production-grade developer portfolio built with React 18, TypeScript, Framer Motion, and Three.js.

## Stack

| Layer | Tech |
|---|---|
| Framework | React 18 + TypeScript (strict) |
| Build | Vite 5 |
| UI | Mantine UI v7 |
| Animation | Framer Motion 11 |
| 3D | Three.js (custom particle field) |
| Architecture | Feature-Sliced Design (FSD) |
| Styling | CSS custom properties + CSS Modules |

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  app/               # App root, theme, global styles
    App.tsx
    theme.ts
    styles/globals.css
  pages/
    home/ui/         # HomePage — lazy-assembled sections
  widgets/           # Full-width page sections
    hero/            # Three.js particle field + hero text
    navbar/          # Scroll-aware sticky nav
    about/           # Bio + experience timeline
    projects/        # Filterable project card grid
    skills/          # Animated skill bars + category tabs
    contact/         # Contact info + social links
    footer/
  features/          # Isolated interactive UI features
    project-card/    # 3D tilt card
    skill-bar/       # Animated progress bar
    contact-form/    # Validated form with loading/success states
  entities/          # Domain data + types
    project/         # Project type + all project data
    skill/           # Skill categories + experience data
  shared/
    lib/
      animations.ts          # All Framer Motion variants
      hooks/useScrollReveal  # IntersectionObserver hook
    ui/
      AnimatedSection/   # Scroll-reveal wrapper
      SectionHeading/    # Overline + title + subtitle
      MagneticButton/    # Hover magnet effect
      CustomCursor/      # Smooth trailing cursor
      ScrollProgress/    # Top progress bar
```

## Connecting the contact form

The form currently simulates a request with a 1.6s delay.
To connect a real endpoint, edit `src/features/contact-form/ui/ContactForm.tsx`:

### Option A — Formspree (easiest)

```bash
npm install @formspree/react
```

```tsx
import { useForm } from '@formspree/react';
// Replace the handleSubmit simulation with Formspree's handleSubmit
```

### Option B — EmailJS

```bash
npm install @emailjs/browser
```

```tsx
import emailjs from '@emailjs/browser';
await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', values, 'PUBLIC_KEY');
```

### Option C — Your own API

```tsx
const res = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(values),
});
if (!res.ok) throw new Error('Failed');
```

## Updating content

All content is data-driven. Edit these two files:

- `src/entities/project/index.ts` — projects
- `src/entities/skill/index.ts` — skills + experience

No component changes needed for content updates.

## Performance notes

- Three.js canvas is lazy-loaded (`React.lazy` + `Suspense`)
- All sections below the fold are lazy-loaded
- Particle count is auto-sized (1600 particles, ~60fps on mid-range hardware)
- `useScrollReveal` uses `triggerOnce: true` — animations fire once, no re-triggering
- Framer Motion variants are centralised in `shared/lib/animations.ts` — no inline variants

## Fonts

Loaded from Google Fonts:

- **Syne** — headings / display
- **DM Sans** — body text
- **JetBrains Mono** — labels, badges, code

Self-host via `fontsource` for production:

```bash
npm install @fontsource/syne @fontsource/dm-sans @fontsource/jetbrains-mono
```

Then replace the Google Fonts `@import` in `globals.css` with:

```css
@import '@fontsource/syne/600.css';
@import '@fontsource/syne/700.css';
@import '@fontsource/syne/800.css';
@import '@fontsource/dm-sans/400.css';
@import '@fontsource/dm-sans/500.css';
@import '@fontsource/dm-sans/600.css';
@import '@fontsource/jetbrains-mono/400.css';
@import '@fontsource/jetbrains-mono/500.css';
```

## Deployment

Works with any static host. Recommended: Vercel.

```bash
npm i -g vercel
vercel
```

Or Netlify:

```bash
npm run build
# drag-drop /dist to netlify.com
```
