# Design System Axiome

## Identité de marque

**Positionnement** : Simple, clair, sans ambiguité. Logique mais humain. Pour des artisans qu'on comprend.

**Personnalité** : Moderne & accessible + Artisanal & local. Une marque avec du caractère qui se démarque du froid tech et du corporate dispersé.

**Ton** : Direct, sans jargon technique, proche du terrain.

---

## Couleurs

Palette en OKLCH pour une meilleure perception des contrastes.

### Light Mode

| Token | OKLCH | Usage |
|-------|-------|-------|
| `text` | `oklch(18.75% 0.014 149.78)` | Texte principal |
| `background` | `oklch(78.52% 0.086 144.70)` | Fond de page |
| `primary` | `oklch(91.22% 0.195 136.75)` | Actions principales, CTA |
| `secondary` | `oklch(38.42% 0.038 144.80)` | Actions secondaires |
| `accent` | `oklch(97.65% 0.046 135.44)` | Highlights, focus |

### Dark Mode

| Token | OKLCH |
|-------|-------|
| `text` | `oklch(94.92% 0.009 150.69)` |
| `background` | `oklch(46.94% 0.094 143.91)` |
| `primary` | `oklch(55.60% 0.177 139.52)` |
| `secondary` | `oklch(81.40% 0.032 145.28)` |
| `accent` | `oklch(21.33% 0.063 135.71)` |

### Couleurs sémantiques

| Token | OKLCH | Usage |
|-------|-------|-------|
| `success` | `oklch(72% 0.15 145)` | Validations, confirmations |
| `error` | `oklch(65% 0.2 25)` | Erreurs, alertes critiques |
| `warning` | `oklch(80% 0.15 85)` | Avertissements |

### Utilisation dans le code

```tsx
// TailwindCSS v4 - utiliser les tokens directement
<div className="bg-background text-text">
  <button className="bg-primary hover:bg-primary/90">
    Action
  </button>
</div>
```

---

## Typographie

### Fonts

| Usage | Font | Variable CSS | Téléchargement |
|-------|------|--------------|----------------|
| Titres | Satoshi | `--font-satoshi` / `font-display` | [fontshare.com/fonts/satoshi](https://www.fontshare.com/fonts/satoshi) |
| Corps | Nunito | `--font-nunito` / `font-sans` | Google Fonts (auto) |
| Code | Geist Mono | `--font-geist-mono` / `font-mono` | Google Fonts (auto) |

### Hiérarchie

```tsx
// Titres - Satoshi (font-display)
<h1 className="font-display text-4xl font-bold">Titre principal</h1>
<h2 className="font-display text-3xl font-semibold">Titre secondaire</h2>
<h3 className="font-display text-2xl font-medium">Titre tertiaire</h3>

// Corps - Nunito (font-sans, défaut)
<p className="text-base">Paragraphe standard</p>
<p className="text-sm">Texte secondaire</p>

// Code - Geist Mono
<code className="font-mono text-sm">code inline</code>
```

### Weights disponibles

**Satoshi** : 400 (Regular), 500 (Medium), 700 (Bold), 900 (Black)
**Nunito** : 200-900 (tous weights)

---

## Composants

### Architecture

```
src/components/
├── atoms/        → Éléments de base (Button, Input, Label, etc.)
├── molecules/    → Compositions simples (Navigation, FeatureCard, etc.)
├── organisms/    → Sections complètes (Hero, Features, Footer, etc.)
└── icons/        → Icônes SVG en composants React
```

### Conventions

```tsx
// Toujours typer les props avec interface
interface ComponentProps {
  className?: string;  // Toujours présent pour override
  // ...props spécifiques
}

// Export default pour les composants
export default function Component({ className = '' }: ComponentProps) {
  return (
    <div className={`styles-de-base ${className}`}>
      {/* ... */}
    </div>
  );
}
```

### Button

Variants : `primary` | `secondary` | `outline`
Sizes : `sm` | `md` | `lg`

```tsx
<Button variant="primary" size="md" href="#action">
  Call to action
</Button>
```

---

## Icônes

### Format

- Composants React SVG
- `stroke="currentColor"` pour héritage de couleur
- Taille par défaut : `h-6 w-6`

### Convention de nommage

```tsx
// Fichier : src/components/icons/NomIcon.tsx
interface IconProps {
  className?: string;
}

export default function NomIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {/* paths */}
    </svg>
  );
}
```

### Icônes disponibles

Box, Menu, Cpu, Github, Smartphone, Users, Image, Database, Twitter, LinkedIn

---

## Spacing & Layout

### Container

```tsx
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  {/* Contenu */}
</div>
```

### Sections

- Padding vertical standard : `py-12`
- Padding vertical large : `py-16` ou `py-20`

### Grilles

```tsx
// 3 colonnes responsive
<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
  {/* Cards */}
</div>
```

---

## États & Interactions

### Hover

```tsx
// Cards
className="transition duration-300 ease-in-out hover:translate-y-[-5px] hover:shadow-xl"

// Links
className="hover:text-primary"

// Buttons
className="hover:bg-primary/90"
```

### Focus

```tsx
className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
```

---

## Visuels

### MVP (actuel)

- Icônes simples et fonctionnelles
- Pas d'illustrations complexes
- Sobriété

### V2 (prévu)

- Photos réelles d'artisans et ateliers
- Authenticité brute
- Scènes métier

---

## Fichiers de configuration

### globals.css

Définition des tokens dans `@theme inline` pour TailwindCSS v4.

### layout.tsx

Chargement des fonts :
- Nunito : Google Fonts (automatique)
- Satoshi : Local (`/public/fonts/satoshi/`)
- Geist Mono : Google Fonts (automatique)

---

## Installation des fonts

### Satoshi (requis)

1. Télécharger depuis [fontshare.com/fonts/satoshi](https://www.fontshare.com/fonts/satoshi)
2. Extraire les fichiers `.woff2`
3. Placer dans `public/fonts/satoshi/` :
   - `Satoshi-Regular.woff2`
   - `Satoshi-Medium.woff2`
   - `Satoshi-Bold.woff2`
   - `Satoshi-Black.woff2`
