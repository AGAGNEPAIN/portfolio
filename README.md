[![Deploy static content to Pages](https://github.com/AGAGNEPAIN/portfolio/actions/workflows/static.yml/badge.svg)](https://github.com/AGAGNEPAIN/portfolio/actions/workflows/static.yml)

# Portfolio

A modern personal portfolio website built with Vite and Preact to showcase projects, skills, experience, and contact information in a clean and responsive interface.

## Overview

This portfolio is designed to present:
- Personal branding and profile information
- A summary of technical skills
- Work experience and background
- Contact details and professional links

It is optimized for readability, mobile responsiveness, and fast loading.

## Tech Stack

- Vite
- Preact
- TypeScript
- CSS Modules
- GSAP (ScrollTrigger, Draggable, Inertia) and Lenis
- WebGL (hand-written shader for the portrait)
- Vitest

## Project Structure

```bash
.
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── hooks/
│   ├── i18n/        # all text content (FR / EN)
│   ├── lib/
│   ├── motion/      # intro sequence, smooth scroll, ship-on-scroll, scroll velocity, magnets, dot field
│   ├── stage/       # the idea / mockup / prod stage engine
│   ├── styles/
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.setup.ts
├── README.md
└── LICENSE
```

## The build stages

The site shows itself being built: it opens as an idea (sketches and sticky notes),
becomes a grey mockup, then ships to the finished page. The control at the bottom
of the screen lets visitors drag between the three stages, and each section ships
as it scrolls into view.

One number drives all of it: `--stage` (0 idea, 1 mockup, 2 prod), a CSS variable set by
`src/stage/stageStore.ts`. `src/styles/stage.css` derives every stage-aware style from it.
The real content is always in the DOM; the earlier stages are only paint.

## Features

- Responsive layout for desktop, tablet, and mobile
- Modern and polished UI
- Easy-to-edit content structure
- Reusable components
- Optimized for static hosting
- Test setup with Vitest