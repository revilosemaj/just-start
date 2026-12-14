# OJA — Portfolio

Here's my personal portfolio website. I'm Oliver, a Web Developer & Frontend Specialist from the Philippines with 7+ years of experience.

Live at: [ojaco.dev](https://ojaco.dev)

## Tech Stack

- **Framework** — Next.js 16 (App Router)
- **Language** — TypeScript
- **Styling** — Tailwind CSS 4
- **Motion** — GSAP (ScrollTrigger, SplitText) + Lenis smooth scroll
- **Email** — EmailJS
- **Font** — Exo (Google Fonts)

## Sections

| Section            | Description                                  |
| ------------------ | -------------------------------------------- |
| Hero               | Intro with name, bio, and social links       |
| Services           | Specialized skills — UI/UX, App Dev, Web Dev |
| Portfolio          | Featured projects with live site previews    |
| Experience         | Work history timeline                        |
| Testimonials       | Client feedback                              |
| Education & Skills | Degrees and technical skill bars             |
| Contact            | Email contact form via EmailJS               |

## Editing Content

All text content lives in one file — **`lib/data.ts`**. Edit it to update names, bios, job history, skills, testimonials, links, etc. without touching any component files.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Create a `.env.local` file for the contact form:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

## Scripts

```bash
npm run dev      # development server (Turbopack)
npm run build    # production build
npm run start    # production server
npm run lint     # ESLint
```

## Project Structure

```
app/
  page.tsx              # Home page — composes all sections
  layout.tsx            # Root layout, font, metadata & providers
  globals.css           # Global styles (Tailwind CSS 4)
  opengraph-image.tsx   # Generated Open Graph image
  robots.ts / sitemap.ts

components/
  Header.tsx            # Fixed navigation & menu
  Hero.tsx
  Services.tsx
  Portfolio.tsx
  Experience.tsx
  Testimonials.tsx
  Education.tsx
  Contact.tsx           # EmailJS contact form
  Footer.tsx
  Preloader.tsx         # Intro loading animation
  SmoothScroll.tsx      # Lenis smooth scroll synced with GSAP
  ScrollTop.tsx         # Scroll-to-top button
  AppState.tsx          # Shared app state context
  ui.tsx                # Small shared UI pieces

lib/
  data.ts               # All text content — edit here
  gsap.ts               # GSAP setup & shared motion tokens
  lenis.ts              # Shared Lenis instance & scroll helpers
```
