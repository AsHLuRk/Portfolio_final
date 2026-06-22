# Aayush Kumar — Portfolio

A personal developer portfolio built with React, Vite, Tailwind CSS v4, Framer Motion,
and an interactive Vanta.js fog background. Features a working terminal widget you can
type real commands into (try `skills`, `about`, or `sudo hire-me`).

## Tech Stack
- React 19 + Vite 7
- Tailwind CSS v4
- Framer Motion (animations)
- Vanta.js + Three.js (animated background)
- Lucide React (icons)

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
```

Output goes to the `dist/` folder.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import your repo.
3. Vercel auto-detects the **Vite** framework preset — no extra config needed.
   - Build Command: `npm run build` (auto-filled)
   - Output Directory: `dist` (auto-filled)
4. Click **Deploy**. Done.

## Before You Deploy — 2 Things To Do

1. **Add your résumé PDF**
   Place a file named exactly `resume.pdf` inside the `public/` folder.
   The "Résumé" button in the nav and the `resume` terminal command both link to `/resume.pdf`.

2. **Update project GitHub links**
   `src/App.jsx` → `featuredProjects` array currently points "AuthService",
   "Real-Time Event Tracker", and "Train Ticket Booking System" to your GitHub
   profile (`https://github.com/AsHLuRk`) as a placeholder. Replace each `link`
   value with the exact repo URL once you confirm them.

## Project Structure

```
src/
  components/
    ProjectCard.jsx       — reusable project card (image OR custom SVG visual)
    ProjectVisuals.jsx    — custom diagrams for backend projects with no screenshots
    Terminal.jsx          — interactive terminal widget (try typing "help")
    SectionHeading.jsx    — shared section header
  hooks/
    useVanta.js           — Vanta.js fog background hook
  App.jsx                 — all page content & sections
  index.css                — Tailwind import + design tokens
```
