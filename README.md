# Matthew Sharp · Portfolio

The portfolio site, built with Next.js, GSAP and Lenis, deployed on Vercel.

## Edit the words

All of the copy lives in one file: [`src/content/site.ts`](src/content/site.ts).

- `PF` holds the headline, the "How I add value" points, each job and each project card.
- `details` holds the longer write-ups shown when you open a project: **How it started** (`story`) and **What I built** (`built`). One entry per project, by title.
- `shots` lists the screenshots for each project's carousel, with their captions. The images are in `public/shots/`.

Photos are in `public/photos/`. The resume is served from `public/resume.pdf`.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` makes the production build.

## How it is put together

- `app/page.tsx` puts the sections in order. Each section is in `src/components/sections.tsx` and is rendered on the server, so all the text is in the HTML.
- `src/components/Behaviors.tsx` runs everything that moves: the work tabs, the nav highlight, the project window and the scroll animations.
- `src/lib/diagrams.ts` draws the hand-drawn "How it works" diagrams. Editable copies are in `design-options/diagrams/` (open them at excalidraw.com).
- `design-options/` is the earlier static prototype, kept for reference.
