# PhysioCare — Physiotherapy & Rehabilitation Centre

A modern, responsive frontend web application for **PhysioCare Physiotherapy & Rehabilitation Centre**, built locally with React, Vite, Tailwind CSS v4, and industry-standard UI/UX enhancement libraries.

## Pages Included

1. **Homepage (`/`)** — Editorial hero section with floating trust badges and animated metrics, clinic introduction, filterable services showcase with detail modals, interactive 3-step treatment approach switcher & specializations, expert physiotherapist cards, auto-advancing patient testimonials carousel, bento-grid facilities showcase with lightbox viewer, FAQ accordion, and appointment CTA banner.
2. **About Us (`/about`)** — Centre story, Mission & Vision, 14+ year milestone timeline, detailed specialist profiles (credentials, languages, availability), Why Choose Us highlights, services overview, treatment methodology, and facility showcase.
3. **Contact Us (`/contact`)** — Dual-mode validated form (**Appointment Enquiry** and **General Question**) powered by React Hook Form + Zod, live field errors, character count, confirmation summary view, clinic contact details, operating hours, social links, and directions card.

## Tech Stack & UI Libraries

- **React 19 + Vite 8** — Fast modular frontend architecture
- **Tailwind CSS v4 (`@tailwindcss/vite`)** — Custom `@theme` design tokens matched to the PhysioCare brand palette (deep navy `#013A63` and clinical teal `#00979D`)
- **React Router (`react-router-dom`)** — Client-side navigation across all pages plus 404 fallback
- **Framer Motion (`framer-motion`)** — Smooth page transitions, scroll-linked reading progress bar & back-to-top ring, `layoutId` pill tabs, animated accordions/modals, and reduced-motion accessibility via `<MotionConfig reducedMotion="user">`
- **React Hook Form + Zod (`react-hook-form`, `zod`, `@hookform/resolvers`)** — Schema-driven client-side form validation with accessible error states
- **Lucide React (`lucide-react`)** — Crisp, consistent UI iconography
- **Sonner (`sonner`)** — Toast notifications for booking requests, contact enquiries, and newsletter subscriptions
- **clsx + tailwind-merge** — Clean `cn()` utility for conflict-free dynamic styling

## Folder Structure

```text
Physiocare/
├── public/
│   ├── physiocare-icon.png
│   ├── physiocare-logo-with-name-and-tagline.png
│   └── images/                # Local high-resolution clinic photography
└── src/
    ├── components/
    │   ├── layout/            # Navbar, Footer, ScrollProgress, PageTransition
    │   ├── ui/                # Button, Badge, SectionHeader, AnimatedCounter, InteractiveModal, SocialIcons
    │   └── features/          # HeroSection, ServicesShowcase, ApproachesSection, ExpertsSection,
    │                          # TestimonialsSection, FacilitiesSection, FaqSection, CtaBanner,
    │                          # AppointmentModal, ContactForm
    ├── context/               # AppointmentContext (global quick-booking modal state)
    ├── data/                  # Centralized clinic content & data
    ├── lib/                   # utils.js, schemas.js, motion.js
    └── pages/                 # HomePage, AboutPage, ContactPage, NotFoundPage
```

## Run Locally

```bash
cd Physiocare
npm install
npm run dev
```

To build and verify lint:

```bash
npm run lint
npm run build
npm run preview
```

> **Note:** All appointment booking, contact enquiry, and newsletter actions operate locally on the frontend for preview purposes—no external backend or form endpoint is called.
