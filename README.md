# Yonathan Oliel · Portfolio

Personal portfolio site. Solutions Engineer with a DevOps and data platform background.

Built by hand with React, Vite, TypeScript and Tailwind CSS. No template, no page builder.

## Stack

- React 18 and TypeScript
- Vite
- Tailwind CSS
- Framer Motion for subtle motion
- Inline SVG for the architecture diagrams

## Local development

```bash
npm install
npm run dev
```

The site runs on http://localhost:5173.

## Build

```bash
npm run build
npm run preview
```

## Deployment

Pushing to `main` triggers a GitHub Actions workflow that builds the site and
publishes it to GitHub Pages. The Vite `base` path is set automatically from the
repository name during the Pages build.

## Structure

```
src/
  components/   UI sections (Nav, Hero, Work, About, ...)
  data/site.ts  All written content in one place
  index.css     Tailwind layers and base styles
public/         Static assets and the downloadable CV
```
