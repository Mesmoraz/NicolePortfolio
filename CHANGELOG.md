# Changelog

All notable changes to Nicole's Portfolio are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased] — 2026-02-22

### Added
- `design/tokens.css`: Two new named palette CSS variables from `palette.txt`:
  - `--color-mustard: #FFD966` — warm yellow highlight accent
  - `--color-plum: #E396DF` — soft pink-purple decorative accent
  - Also added readable aliases `--color-yale-blue`, `--color-blazing-flame`, `--color-lavender-grey` pointing to the same values as the semantic tokens for clarity.
- `tailwind.config.js`: Registered `mustard` and `plum` as Tailwind color utilities so they can be used with `bg-mustard`, `text-plum`, opacity variants (`bg-mustard/30`), etc.

### Changed

#### Color Palette — `design/tokens.css`
Remapped all five semantic color tokens to the new 5-color palette sourced from `palette.txt`:

| Token | Old Value | New Value | Palette Name |
|---|---|---|---|
| `--color-dark-umber` | `#412720` | `#093C51` | Yale Blue |
| `--color-persimmon` | `#CF5729` | `#FC440F` | Blazing Flame |
| `--color-oxide` | `#562E25` | `#1a5e79` | Teal Mid (derived) |
| `--color-brick` | `#AE3A1F` | `#C83A0C` | Deep Flame (derived) |
| `--color-sand` | `#B2745E` | `#9999C3` | Lavender Grey |

Because all components reference these tokens via CSS variables, the updated colors propagate automatically site-wide to:
- Navigation hover/active states and focus rings (`persimmon`)
- Footer background (`dark-umber` → Yale Blue deep navy)
- All heading and primary text colors (`dark-umber`)
- CTA buttons and primary links (`persimmon` → Blazing Flame)
- Tagline text on hero (`sand` → Lavender Grey)
- Prose blockquotes and pull-quotes (`persimmon`)
- Secondary text and subsection titles (`oxide` → Teal Mid)
- Hover states on links and buttons (`brick` → Deep Flame)
- Acting tiles bullet dots (`sand` → Lavender Grey)

#### Tag / Subtitle — `components/content/HeadshotHero.tsx`
- Changed hero tagline from `Actor • Musical Theatre • Dance` to `Actor and Musical Theatre Professional`.

#### Quick Stats Dots — `components/content/HeadshotHero.tsx`
- Updated three stat indicator dots to use all three primary palette accents:
  - "New York, NY" dot: `bg-persimmon` (Blazing Flame)
  - "Available for Representation" dot: `bg-mustard` (Mustard) — new
  - "Union Eligible" dot: `bg-plum` (Plum) — new

#### Bio Page — `components/content/BioContent.tsx`
- **Removed** the "Short Bio" section (heading + paragraph) from the rendered bio content. The Bio page now displays only the long-form biography.
- Cleaned up the `bioContent` string: removed the `# Bio Content for Nicole` top-level heading, `## Short Bio` section, and `## Long Bio` section header. The prose now flows directly without redundant page-internal headings (the page already has its own `<h1>` title).
- Updated skill chip backgrounds from `bg-sand/20` to `bg-mustard/30` to visibly incorporate the Mustard palette color.
- Updated the "Seeking Representation" card accent from `persimmon` (Blazing Flame, a CTA color) to `plum` to differentiate it visually and use the full palette — background `bg-plum/10`, border `border-plum/30`, heading `text-dark-umber`.

#### Documentation — `README.md`
- Updated **Brand Identity** section to reflect the new color palette with a reference table showing semantic token → palette name → hex → usage mapping.
- Updated aesthetic description to reflect new palette direction.

---

## Prior History

See git log for changes prior to this entry. The main branch history includes:

- `b466e435` — Add utility function for asset path handling and update headshot image source
- `ffd5965b` — Update headshot image source and add new headshot file
- `76601c95` — Refactor Press and Resume pages to improve text formatting and remove unused imports
- `b35bb367` — Add Press and Resume pages with structured data and components
- `01ac24a5` — Fix GitHub Pages deployment configuration
