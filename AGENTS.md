# AGENTS.md — Billet Raceworks

## Project Overview
Product teaser and future technical documentation site for **Billet Raceworks** (CNC-milled racing electric skateboards).
- **Phase 1 (Current):** Dark-mode product teaser, engineering highlights, and email inquiry/waitlist CTA.
- **Phase 2 (Planned):** Technical documentation (MDX) and either direct email ordering or an embedded webshop. Keep commerce/CTA logic isolated so it can be swapped later without refactoring pages.

## Stack & Dependencies
- **Framework:** Astro 5+ (static output by default, zero client JS unless required).
- **Styling:** Tailwind CSS v4 via `@tailwindcss/vite` (do NOT install deprecated `@astrojs/tailwind`).
- **Language:** TypeScript (`strict` mode).
- **Content/Docs:** Astro Content Collections (`src/content/docs/`) using Markdown/MDX.

## Commands
Run verification commands after every code change before finishing a task:
- `npm run dev` — local dev server
- `npx astro check` — Astro + TypeScript typecheck
- `npm run build` — production static build (must pass with 0 errors)

## Architecture & Directory Map
- `src/layouts/` — Base HTML shell (`BaseLayout.astro`) and future docs layout (`DocsLayout.astro`).
- `src/pages/` — File-based routes (`index.astro`, `docs/[...slug].astro`).
- `src/components/` — Small, single-purpose `.astro` components.
- `src/components/InquiryCTA.astro` — Single source of truth for all "Order / Inquire / Waitlist" actions. Do not hardcode `mailto:` links or checkout logic across other components.
- `src/content/docs/` — Technical documentation (Markdown/MDX) with typed frontmatter in `src/content.config.ts`.
- `src/styles/global.css` — Tailwind v4 `@import "tailwindcss";` and `@theme` design tokens.
- `src/assets/` — Raw product renders and photos (always render via Astro's `<Image />` component for WebP/AVIF optimization).

## Visual & Brand Direction
Derive the palette from the physical hardware (raw CNC billet aluminum, matte black/carbon, gold-anodized wheel hubs, red bushing accents):
- **Surfaces:** Matte dark charcoal (`--color-bg: #0b0c0e`, `--color-surface: #141619`, `--color-border: #262a30`).
- **Text:** Crisp off-white (`--color-text: #eceef0`), machined aluminum muted (`--color-muted: #8a9199`).
- **Primary Accent:** Anodized gold (`--color-accent: #c89b3c`) for primary CTAs and active states.
- **Secondary Accent:** Anodized red (`--color-alert: #c93b2b`) reserved strictly for status badges or technical callouts.
- **Typography:** Geometric sans-serif for headings/body; monospace for all technical specs, part numbers, and telemetry data.
- **Units:** Metric system only (km/h, mm, kg, Nm, kW, V).

## Verification Workflow
1. After editing, run `npx astro check` and `npm run build`.
2. If Playwright MCP is available, inspect `http://localhost:4321` at **1440×900** (desktop) and **390×844** (mobile):
   - Verify zero console errors and zero horizontal overflow.
   - Verify product renders have high contrast against the dark surface and legible text overlays.

## Explicit Don'ts
- **No AI design clichés:** No purple/cyan neon glows, no glassmorphism blur cards, no generic SaaS gradients, no floating stock illustrations. Keep the UI flat, sharp-edged (2px–4px max radius), and hardware-focused.
- **No hardcoded colors:** Always use CSS variables / `@theme` tokens from `src/styles/global.css`.
- **No unnecessary JS:** Do not add React, Vue, or client-side animation libraries unless explicitly requested. Use CSS transitions and native HTML (`<details>`, `<dialog>`).
- **No unapproved dependencies:** Ask before running `npm install` for any new package.
- **No scope creep:** Do not refactor unrelated files or invent placeholder marketing copy with hype adjectives ("revolutionary", "game-changing"). Keep copy terse and engineering-focused.