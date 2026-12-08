<div align="center">
  <img src="public/logos/abhiview-logo.png" alt="abhiview logo" width="220" />
  <h1>abhiview — Portfolio of Abhilash S.</h1>
  <p>
    <strong>Full-Stack Software Engineer, UI/UX &amp; Brand Designer</strong><br />
    Interactive Obsidian &amp; Amber portfolio built with <strong>Nuxt 3</strong>, <strong>Vue 3</strong>, <strong>TypeScript</strong>, <strong>Tailwind CSS</strong>, and <strong>Three.js</strong>.
  </p>

  <p>
    <a href="https://github.com/Abhilash0143/abhiview-portfolio">Repository</a> &bull;
    <a href="https://www.linkedin.com/in/abhilash-s-b742b4189">LinkedIn</a> &bull;
    <a href="mailto:abhilashmoksha@gmail.com">Email</a>
  </p>
</div>

---

## Overview

`abhiview-portfolio` is a multi-page portfolio and project inquiry web application presenting brand design, UI/UX engineering, full-stack applications, ERP case studies, structured website plans, and direct contact workflows.

## Key Features

- **Interactive 3D Companion Hero (`HeroBot3D.vue`)**: Custom Three.js desk companion robot and laptop scene with drag-to-orbit rotation, auto-cycling laptop screens (`code`, `ui`, `brand`), click-to-stand greeting animation, and a load-only CSS companion boot loader during WebGL initialization.
- **Responsive Scroll-Linked Backdrop (`KineticBackdrop.vue`)**: Desktop/tablet 3D telemetry companion and mobile Bezier scroll progress rail.
- **Core Toolkit Constellation (`TechStackSection.vue`)**: Focused 12-item interactive stack showcase (Figma, Photoshop, JavaScript, TypeScript, React, Vue.js, Nuxt 3, Tailwind CSS, Node.js, PostgreSQL, Docker, AWS) with proximity dock scaling and live discipline telemetry.
- **Sticky Shipped Products Deck (`WorkSection.vue`)**: Stacked showcase cards with mouse-reactive snapshot cards and live preview/architecture summaries for `Maruthi Homoeo`, `Finance & Cash-Flow Dashboard`, `E-Commerce Storefront`, `Ausum Gold ERP`, and `Inventory Operations`.
- **Scroll-Driven Plan Spread (`usePlanDeckSpread.ts`)**: Interactive quote tiers (`LaunchPad`, `Growth Engine`, `Sovereign Build` + `Care Lite`, `Revamp & Updates`, and `Commerce & Web Apps`) with plan-to-contact form prefill.
- **Deep-Dive Case Studies (`CaseStudyView.vue`)**: Interactive phase breakdown, module explorers, and build notes routed per project slug.
- **Direct Form Submissions (`ContactSection.vue`)**: Web3Forms submission support with automatic `mailto:` fallback and pre-populated quote context.

## Multi-Page Routes

| Route | Component | Purpose |
| :--- | :--- | :--- |
| `/` | `pages/index.vue` → `WorkSection` | Home hero with 3D robot, core toolkit, shipped products, services, process timeline & plans |
| `/about` | `pages/about.vue` → `AboutSection` | Editorial bio, full skills matrix (`Design`, `Frontend`, `Backend`, `DevOps`), collapsible experience tree & certifications |
| `/services` | `pages/services.vue` → `ServicesSection` | Interactive UI/UX, branding, web design, full-stack dev & revamp service explorer |
| `/plans` | `pages/plans.vue` → `PricingSection` | Website & application quote packages with scope breakdown |
| `/compare` | `pages/compare.vue` → `CompareSection` | Side-by-side plan ownership, maintenance, and deliverable comparison |
| `/contact` | `pages/contact.vue` → `ContactSection` | Inquiry form (`Web3Forms` / `mailto:`), direct phone/email & social profiles |
| `/work/[slug]` | `pages/work/[slug].vue` → `CaseStudyView` | Per-project engineering & design case studies (`maruthi`, `ausum`, `finance`, `ecommerce`, `inventory`) |

## Tech Stack

- **Framework**: [Nuxt 3](https://nuxt.com/) (`3.16.2`) & [Vue 3](https://vuejs.org/) (`3.5`)
- **3D / Graphics**: [Three.js](https://threejs.org/) (`0.187`)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (`@nuxtjs/tailwindcss`) + Obsidian/Amber theme tokens (`assets/css/main.css`)
- **UI & State**: [Pinia](https://pinia.vuejs.org/), [PrimeVue](https://primevue.org/), shared SSR `useState` composable (`composables/usePortfolioApp.ts`)
- **Runtime Server**: Nitro (`node-server` preset) with `server/plugins/fix-node-localstorage.ts` compatibility guard for newer Node versions

## Project Structure

```text
.
├── app/
│   └── router.options.ts         # Scroll restoration & smooth anchor routing
├── assets/css/main.css           # Obsidian/Amber theme tokens & root scaling
├── components/                   # Sections, 3D HeroBot, TechStack, Backdrop & CaseStudy views
├── composables/                  # Shared navigation state & scroll deck spread animation
├── pages/                        # File-based routes (/, /about, /services, /plans, /compare, /contact, /work/[slug])
├── public/                       # Brand marks, portraits & project snapshots
├── server/plugins/               # Node SSR compatibility plugin
├── app.vue                       # Persistent shell (Backdrop, Header, Footer, NuxtPage, Toast)
└── nuxt.config.ts                # Nuxt configuration, fonts, modules & runtimeConfig
```

## Getting Started

### Prerequisites

- **Node.js** 18+ (tested on Node 25 with `server/plugins/fix-node-localstorage.ts`)
- **npm**

### Installation

```bash
git clone https://github.com/Abhilash0143/abhiview-portfolio.git
cd abhiview-portfolio
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and add your free [Web3Forms](https://web3forms.com/#start) public access key for contact form submissions (optional — falls back to opening the user's default mail client if omitted):

```bash
cp .env.example .env
```

```env
NUXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key
```

### Development

Start the development server at `http://localhost:3000`:

```bash
npm run dev
```

### Production Build & Preview

```bash
npm run build
npm run preview
```

For static hosting generation:

```bash
npm run generate
```

---

<p align="center">
  Built in Bengaluru by <a href="https://github.com/Abhilash0143">Abhilash S.</a>
</p>
