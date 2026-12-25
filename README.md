# Sathvik Valluri — Portfolio

Personal site built with React, Vite, Tailwind CSS v4 and Framer Motion.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Editing content

All text (intro, projects, experience, skills, coursework, honors, links) lives in
`src/data/content.js`. Colors are the five `--*-bg / --*-fg / --*-ac` sets at the top of
`src/index.css`.

## Files to add

- `public/Resume-Sathvik-Valluri.pdf` — linked from "Download as PDF".
- `public/headshot.jpg` — already included; replace it to change the photo.

## Deploy to Vercel

Vercel detects Vite automatically (build command `npm run build`, output `dist`).

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project**, import the repository, and click **Deploy**.

Or from the command line: `npx vercel` (preview) and `npx vercel --prod` (production).

## Structure

```
src/
  App.jsx                 page layout
  data/content.js         all site copy
  components/
    Header.jsx            name + menu button, full-screen menu
    ProgressBar.jsx       scroll progress bar
    Hero.jsx              headline + photo
    Intro.jsx
    Projects.jsx          center timeline, cards alternate sides
    Experience.jsx        experience & education timeline
    Resume.jsx            skills / coursework / honors accordions
    Contact.jsx
    Timeline.jsx          shared timeline line, fill and dots
    Reveal.jsx            fade-in wrapper and section heading
  hooks/
    useTimeline.js        sizes the line and drives the fill from scroll
    useMediaQuery.js
```
