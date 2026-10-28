# Potluri Guna Sankar | Portfolio

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-0AE448?logo=greensock&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white)

An interactive, 3D-flavoured personal portfolio for Potluri Guna Sankar, a Computer Science Engineering student at VIT Vellore. It combines scroll-driven storytelling with a WebGL black hole hero, a live Visakhapatnam clock and a hidden Formula 1 mini-game, while staying fast, responsive and accessible.

**Live site:** https://potlurigunasankar.vercel.app

## Features

- **Black hole hero** on the home page, rendered with WebGL and tuned for phones and desktops
- **Name-to-G logo:** the full name collapses into a single "G" as you scroll
- **Live clock** showing Visakhapatnam time (IST) in 12-hour format
- **Light and dark themes** with a toggle that shrinks to a sun or moon icon on scroll
- **Scroll storytelling:** smooth scrolling and word-by-word text reveals
- **Interactive 3D globe** with a pin on Visakhapatnam that opens Google Maps
- **About, Projects and Contact pages** with education cards, skills and icon-based contact boxes
- **Custom cursor ring** on devices with a mouse
- **Opening loader** with a 0 to 100% counter
- **Hidden F1 dodge game:** press `G` anywhere on the site to play
- **Responsive and accessible:** keyboard focus states, ARIA labels and `prefers-reduced-motion` support
- **Mobile menu and custom 404 page** that match the site's design
- **SEO basics:** per-page titles and descriptions, canonical tags, sitemap and robots.txt

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React, TypeScript, Vite |
| Routing | React Router |
| Animation | GSAP (with ScrollTrigger), Lenis smooth scrolling |
| 3D | Three.js |
| Styling | Plain CSS with variables, Tailwind CSS (hero section), shadcn/ui utilities |
| Icons | React Icons |
| Fonts | DM Sans, Syne (Google Fonts) |
| Hosting | Vercel |

## Project structure

```text
.
├── index.html
├── vercel.json              # Routes every URL to index.html (single-page app)
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── sitemap.xml          # SEO sitemap
│   └── robots.txt           # SEO robots.txt
│   └── llms.txt             # LLM Prompting
│   └── logos/               # VIT and Narayana logos
└── src/
    ├── main.tsx
    ├── App.tsx              # Router, smooth scroll, game trigger
    ├── portfolio.css        # Theme variables and all site styles
    ├── usePageMeta.ts       # Manage page titles/descriptions and pre-render metadata
    ├── components/
    │   ├── Header.tsx       # Logo morph, theme toggle, navigation
    │   ├── Clock.tsx        # Visakhapatnam time
    │   ├── Loader.tsx
    │   ├── Cursor.tsx
    │   ├── Footer.tsx
    │   ├── Game.tsx         # Hidden F1 dodge game
    │   ├── Globe.tsx        # three.js globe with clickable pin
    │   ├── PageTransition.tsx  # Fade-in/out between pages
    │   └── ui/
    │       └── blackhole-hero-section.tsx   # From 21st.dev
    └── pages/
        ├── Home.tsx
        ├── NotFound.tsx     # Custom 404 page
        ├── About.tsx
        ├── Projects.tsx
        └── Contact.tsx
        
```

## Getting started

**Prerequisites:** a current LTS version of [Node.js](https://nodejs.org) (v20 or newer) and Git.

```bash
git clone https://github.com/gunasankarpotluri-web/portfolio.git
cd portfolio
npm install
npm run dev
```

Open the local address printed in the terminal (usually `http://localhost:5173`).

### Scripts

| Command | What it does |
|   ---   |     ---      |
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

## Customising

- **Text and content:** edit the files in `src/pages/`.
- **Colours and theme:** change the CSS variables at the top of `src/portfolio.css` (`:root` for dark mode, `:root[data-theme="light"]` for light mode).
- **Logo font:** set `--logo-font` in `src/portfolio.css`.
- **Black hole quality:** adjust the `steps` and `resolution` props in `src/pages/Home.tsx` if you need more performance.
- **Game difficulty:** change the speed values in `src/components/Game.tsx`.

## Deployment

The site is deployed on [Vercel](https://vercel.com) as a static Vite app:

1. Push the repository to GitHub.
2. In Vercel choose **Add New → Project**, import the repository and keep the **Vite** preset (build command `npm run build`, output directory `dist`).
3. `vercel.json` rewrites all routes to `index.html`, so refreshing a page like `/about` works.

Every push to `main` redeploys automatically.

## Sources and credits

**Libraries and tools**

| Name | Used for | Link |
| --- | --- | --- |
| React | UI library | https://react.dev |
| Vite | Build tool and dev server | https://vite.dev |
| TypeScript | Typed JavaScript | https://www.typescriptlang.org |
| React Router | Page routing | https://reactrouter.com |
| GSAP and ScrollTrigger | Animation and scroll effects | https://gsap.com |
| Lenis | Smooth scrolling | https://github.com/darkroomengineering/lenis |
| Three.js | 3D globe | https://threejs.org |
| Tailwind CSS | Styling for the hero section | https://tailwindcss.com |
| shadcn/ui | Component tooling used by the hero component | https://ui.shadcn.com |
| React Icons | Contact and theme icons | https://react-icons.github.io/react-icons/ |
| Google Fonts | DM Sans and Syne typefaces | https://fonts.google.com |
| Vercel | Hosting | https://vercel.com |

**Third-party components and inspiration**

- **Black hole hero section** by yura on 21st.dev: https://21st.dev/@yura/components/blackhole-hero-section. This component is not my own work; please check its page for the author's terms before reusing it.
- **Design inspiration:** the shrinking logo and location-clock ideas were inspired by https://soliciabrown.com. No code or assets from that site were reused.

**Assets and trademarks**

- The VIT and Narayana logos belong to their respective institutions and are used here only to identify my education.

## AI assistance

This project was built with AI-assisted development using Claude (Anthropic) inside the Antigravity IDE. I directed the design and features, and I review and learn from the code as I build my JavaScript and React skills.

## Contact

- Email: gunasankarpotluri@gmail.com
- LinkedIn: https://www.linkedin.com/in/potlurigunasankar
- GitHub: https://github.com/gunasankarpotluri-web

## License

© 2026 Potluri Guna Sankar. All rights reserved. The source is shared for viewing and reference only.