# Billet Raceworks — Teaser Site

Product teaser and technical platform pages for Billet Raceworks electric raceboards.

## Stack

- **Astro 5** — static output, zero client JavaScript.
- **Tailwind CSS v4** — via `@tailwindcss/vite`.
- **TypeScript** — `astro/tsconfigs/strict`.

## Commands

```sh
npm install
npm run dev
npm run check
npm run build
```

## Product pages

Product entries live in `src/content/products/*.md` and are rendered by
`src/pages/products/[slug].astro`. To add a platform, create a Markdown file
with frontmatter matching the schema in `src/content.config.ts`. Product images
belong in `src/assets/products/<slug>/` and are referenced relative to the
Markdown file so Astro can optimize them.

## Deployment

Pushes to `main` build and deploy the site with GitHub Pages via
`.github/workflows/deploy.yml`.

Enable Pages once in the repository under **Settings → Pages → Build and
deployment → Source: GitHub Actions**. The site is published at:

`https://bencevisztra.github.io/Billet-Raceworks-Teaser-Site/`
