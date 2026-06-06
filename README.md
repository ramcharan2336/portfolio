# Ramcharan Kottam — Portfolio

Personal portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Fonts**: Syne (display) + DM Sans (body) via `next/font/google`

## Getting started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

All content lives in one file: **`src/lib/data.ts`**

Edit that file to update your name, email, links, experience, projects, and skills — everything else updates automatically.

## Deploy

```bash
# Build for production
npm run build

# Or deploy instantly to Vercel
npx vercel
```

## Project structure

```
src/
  app/
    layout.tsx       # Root layout, fonts, metadata
    page.tsx         # Main page — assembles all sections
    globals.css      # Base styles + Tailwind directives
  components/
    Navbar.tsx       # Fixed nav with scroll detection
    Hero.tsx         # Hero section with animations
    About.tsx        # About + stat cards
    Experience.tsx   # Work/research timeline
    Projects.tsx     # Project cards grid
    Skills.tsx       # Skills grouped by category
    Contact.tsx      # Contact CTA
    Footer.tsx       # Footer
  lib/
    data.ts          # ← All content lives here
```
