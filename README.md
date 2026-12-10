# Precious General Trading FZC — Next.js

Converted from the supplied Vite + React + TanStack Router project to a standard Next.js App Router structure. The existing page components, visual styles, data, logo and interactions have been retained where possible.

## Requirements
- Node.js 20.9+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production
```bash
npm run build
npm start
```

## Structure
- `src/app`: Next.js routes and layout
- `src/components`: reusable UI, layout and page components
- `src/data`: categories, industries, images and SEO content
- `src/context`: cookie consent state
- `src/lib`: navigation helpers
- `public`: static images and icons

The contact and quote forms currently retain the original front-end interaction. Connect a backend or email service before using them to receive live submissions.
