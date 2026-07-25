# CLAUDE.md — Axiome Hub

Conventions globales Axiome : voir `../CONVENTIONS.md`

## Project Overview

Site vitrine Axiome construit avec **Astro + Vue** (islands) et **TailwindCSS v4**.
Présente les apps de la suite, attire contributeurs et beta testeurs, fournit les liens de téléchargement.

## Development Commands

- `bun install` — Installer les dépendances
- `bun run dev` — Serveur de dev Astro
- `bun run build` — Build statique (SSG)
- `bun run preview` — Preview du build
- `bun run lint` — Linting

**Package manager** : bun (compatible pnpm/npm)

## Architecture

- **Astro** : Pages `.astro` dans `src/pages/`
- **Vue** : Islands interactifs (ThemeToggle, menu mobile, formulaires)
- **Tailwind CSS v4** : Tokens partagés depuis `DESIGN.md`
- **Composants** : Atomic design dans `src/components/`
- **Données apps** : Source unique dans `src/data/apps.ts`

## Routes

```
src/pages/
├── index.astro          → /
├── apps/
│   ├── index.astro      → /apps
│   └── [slug].astro     → /apps/plume, /apps/scribe, etc.
├── contribute.astro     → /contribute
├── beta.astro           → /beta
└── docs.astro           → /docs (redirige vers VitePress)
```

## Styling

- Tokens couleurs : voir `../DESIGN.md`
- Fonts : Nunito (sans), Satoshi (display), Clash Display (alt)
- Dark mode : classe `.dark` sur `<html>`
