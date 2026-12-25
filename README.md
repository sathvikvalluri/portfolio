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

All text (bio, projects, experience, skills, education, coursework, honors, links) lives in
`src/data/content.js`. Colors are the variables at the top of `src/index.css`.

Each page has its own address: `/`, `/projects`, `/experience` and `/resume`.
`vercel.json` sends those addresses to the app so they work on refresh.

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
  App.jsx                 routes, page transitions, background
  data/content.js         all site copy
  pages/
    Home.jsx              photo, bio, links, skills, education
    Projects.jsx          center timeline, cards alternate sides
    Experience.jsx        experience & education timeline
    Resume.jsx            PDF link, coursework, honors
  components/
    Header.jsx            name + page links
    Footer.jsx
    Timeline.jsx          shared timeline line, fill and dots
    Reveal.jsx            fade-in wrapper and headings
    BrandIcons.jsx        GitHub and LinkedIn icons
  hooks/
    useTimeline.js        sizes the line and drives the fill from scroll
    useMediaQuery.js
```
