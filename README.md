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
- CSS
- Vitest

## Project Structure

```bash
.
├── public/                 # CV files, favicons, share image, sitemap
├── src/
│   ├── assets/             # portrait
│   ├── components/
│   │   ├── Hero/           # split-screen opening
│   │   ├── Intro/          # the pitch
│   │   ├── Experiences/    # career history
│   │   ├── Stack/          # skills by layer
│   │   ├── Contact/        # contact section and footer
│   │   ├── Nav/            # links and language switch
│   │   ├── Thread/         # scroll-drawn line running down the page
│   │   ├── Companion/      # docked portrait: reading progress and menu
│   │   ├── common/         # shared building blocks (Reveal, SkillList, CvLink…)
│   │   └── icons/
│   ├── hooks/
│   ├── i18n/               # French and English content
│   ├── lib/                # framework-free helpers
│   ├── styles/             # design tokens and global rules
│   ├── App.tsx
│   └── main.tsx            # client entry and build-time prerender
├── index.html
├── vite.config.ts
└── vitest.setup.ts
```

A component lives in its own folder with its styles and tests. Sections made of
several components (Contact, Experiences, Nav) group them under one folder.

## Scripts

```bash
npm run dev        # local server
npm run build      # type-check, bundle and prerender to dist/
npm test           # unit tests
npm run lint       # Biome
npm run typecheck
```

## Features

- Responsive layout for desktop, tablet, and mobile
- Modern and polished UI
- Easy-to-edit content structure
- Reusable components
- Optimized for static hosting
- Test setup with Vitest