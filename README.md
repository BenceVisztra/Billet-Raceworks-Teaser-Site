# Billet Raceworks — Teaser Site

Product teaser and technical platform pages for Billet Raceworks electric raceboards.

## Stack

- **Astro 5** — static output, minimal client JavaScript.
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

Pushes to `main` deploy to two targets:

- **Netlify** — builds from `netlify.toml` (`npm run build`, publish `dist`) and serves the custom domain `https://billetraceworks.eu/`.
- **GitHub Pages** — builds via `.github/workflows/deploy.yml` at `https://bencevisztra.github.io/Billet-Raceworks-Teaser-Site/`.

GitHub Pages requires **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Inquiry form

`/inquire/` posts to **Netlify Forms** and redirects to `/inquire/thanks/` on
success.

After the first Netlify deploy, configure the email notification once:

1. Open **Netlify → Forms → inquiry**.
2. Go to **Settings → Form notifications**.
3. Add an **Email notification** for `sales@billetraceworks.eu`.

Netlify stores each submission and sends the notification email. The form is
not processed on the GitHub Pages mirror.
