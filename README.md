# Potluri Guna Sankar | Portfolio

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-0AE448?logo=greensock&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white)

The personal portfolio of Potluri Guna Sankar, a Computer Science Engineering student at VIT Vellore. It combines an editorial layout with a WebGL black hole hero, scroll-driven text, a 3D globe and a hidden mini-game, and stays fast, responsive and accessible.

**Live site:** https://potlurigunasankar.vercel.app

![Portfolio preview](public/og-image.png)

## Features

- **Black hole hero** rendered with WebGL, tuned separately for desktop and phones. It is orange in dark mode and blue in light mode.
- **Light and dark themes** with a header toggle that shrinks to a sun or moon icon on scroll.
- **Name-to-G logo** that collapses as you scroll, and a **live Visakhapatnam clock** (IST, 12-hour).
- **Scroll-driven home page:** a word-by-word statement, a skills ticker and a large section index.
- **About, Projects and Contact pages** with education rows, skill chips, a 3D globe whose pin opens Google Maps, and icon contact boxes.
- **Opening loader** and animated **page transitions**.
- **Space backdrop:** a generated starfield over an optional dimmed photograph.
- **Hidden F1 dodge game:** press `G` anywhere on the site.
- **Mobile menu** that replaces the navigation links on small screens.
- **Custom 404 page** that matches the hero.
- **Accessibility:** skip link, ARIA labels, visible focus states, `prefers-reduced-motion` support and an error boundary so one failing component cannot blank the site.
- **Search and sharing:** per-page titles and descriptions, canonical URLs, Open Graph and Twitter tags, JSON-LD structured data, `sitemap.xml`, `robots.txt` and `llms.txt`.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React, TypeScript, Vite |
| Routing | React Router |
| Animation | GSAP (ScrollTrigger), Lenis smooth scrolling |
| 3D | Three.js (globe) and a WebGL shader hero |
| Styling | Plain CSS with custom properties; Tailwind CSS utilities for the hero layout |
| Icons | React Icons |
| Fonts | DM Sans, Syne, Cormorant Garamond, JetBrains Mono (Google Fonts) |
| Tooling | oxlint |
| Hosting | Vercel |

## Project structure

```text
.
├── index.html               # Static meta tags, Open Graph and JSON-LD
├── vercel.json              # SPA rewrites and security headers
├── vite.config.ts
├── public/
│   ├── bg/space.jpg         # Optional backdrop photograph
│   ├── logos/               # Institution logos
│   ├── favicon.svg
│   ├── og-image.png
│   ├── robots.txt
│   ├── sitemap.xml
│   └── llms.txt
└── src/
    ├── main.tsx
    ├── App.tsx              # Routes, smooth scroll, page metadata, game trigger
    ├── portfolio.css        # Theme tokens and all site styles
    ├── index.css            # Tailwind import
    ├── usePageMeta.ts       # Per-page title, description and canonical URL
    ├── components/
    │   ├── Backdrop.tsx
    │   ├── Clock.tsx
    │   ├── ErrorBoundary.tsx
    │   ├── Footer.tsx
    │   ├── Game.tsx
    │   ├── Globe.tsx
    │   ├── Header.tsx
    │   ├── Loader.tsx
    │   ├── PageTransition.tsx
    │   └── ui/blackhole-hero-section.tsx
    └── pages/
        ├── Home.tsx
        ├── About.tsx
        ├── Projects.tsx
        ├── Contact.tsx
        └── NotFound.tsx
```

## Getting started

**Prerequisites:** Node.js 20.19 or newer (22 LTS recommended) and Git.

```bash
git clone https://github.com/gunasankarpotluri-web/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open the address printed in the terminal (usually `http://localhost:5173`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and builds to `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs oxlint |

No environment variables or API keys are required.

## Customising

- **Content:** edit the files in `src/pages/`. Page titles and descriptions live in the `META` table in `src/App.tsx`.
- **Colours:** change the accent and other tokens at the top of `src/portfolio.css` (`:root` for dark mode, `:root[data-theme="light"]` for light mode).
- **Light-mode hero colours:** edit `LIGHT_HERO_COLORS` in `src/useTheme.ts`.
- **Site address:** if the domain changes, update `SITE_URL` in `src/usePageMeta.ts`, the URLs in `index.html`, `sitemap.xml`, `robots.txt` and `llms.txt`.
- **Backdrop photo:** replace `public/bg/space.jpg`, or delete the `.backdrop-photo` element in `src/components/Backdrop.tsx` to keep only the starfield.

## Deployment

The site is deployed on [Vercel](https://vercel.com) as a static Vite app (build command `npm run build`, output directory `dist`). `vercel.json` rewrites every route to `index.html` so deep links and refreshes work, and sets security headers including a Content-Security-Policy. Pushing to `main` redeploys automatically.

## Credits

- **Black hole hero:** [Black Hole Hero Section](https://21st.dev/@yura/components/blackhole-hero-section) by yura on 21st.dev. This component is not my own work; check its page for the author's terms before reusing it.
- **Design inspiration:** editorial layouts such as [soliciabrown.com](https://soliciabrown.com). No code or assets were reused.
- **Backdrop photograph:** NASA, ESA, CSA and STScI (James Webb Space Telescope).
- **Libraries:** [React](https://react.dev), [Vite](https://vite.dev), [React Router](https://reactrouter.com), [GSAP](https://gsap.com), [Lenis](https://github.com/darkroomengineering/lenis), [Three.js](https://threejs.org), [Tailwind CSS](https://tailwindcss.com) and [React Icons](https://react-icons.github.io/react-icons/).
- **Logos** of VIT and Narayana Educational Institutions belong to their institutions and are used only to identify my education.

## AI assistance

This project was built with AI-assisted development using Claude (Anthropic). I directed the design and features, and I review the code as I build my skills.

## Contact

- LinkedIn: https://www.linkedin.com/in/potlurigunasankar
- GitHub: https://github.com/gunasankarpotluri-web
- Email and more: see the [Contact page](https://potlurigunasankar.vercel.app/contact)

## License

© 2026 Potluri Guna Sankar. All rights reserved. The source is shared for viewing and reference only.