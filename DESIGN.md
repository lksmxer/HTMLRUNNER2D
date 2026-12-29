# Design System: Szakma Sztár Gyakorló

Adapted from the user-supplied Spotify-inspired dark design specification for the **Infokommunikációs hálózatépítő és -üzemeltető** exam-prep web app.

## Design Read & Dials

Reading this as: focused adaptive exam-prep web app for Hungarian networking and electronics students, in a dark charcoal audio-console language, dial `ENERGY 2 / RHYTHM 2 / MOTION 1`.

- **ENERGY 2 (Balanced):** calm charcoal surfaces keep long study sessions comfortable; one vivid green accent (`#1ed760`) anchors the brand mark, active states, and the primary action.
- **RHYTHM 2 (Consistent with breaks):** structured sidebar navigation pairs with a single spacious quiz card, a compact single-row stat strip, and quiet footer links.
- **MOTION 1 (Hover and focus states only):** subtle hover/active transitions and mobile drawer slide; disabled under `prefers-reduced-motion: reduce`.

## Antislop R-37 Owner Overrides

Confirmed during design alignment:

1. **Dark-only theme (R-21):** light-mode toggle removed; near-black surfaces follow the supplied direction strictly.
2. **Full-pill buttons and pill search (R-11 override):** buttons and source filters use `9999px` pill radius and search uses `500px`; cards, answer options, and dialogs stay `8px` and metadata tags stay `4px` to preserve clear shape hierarchy.
3. **Readable Hungarian button casing (R-06 applied):** uppercase with wide letter-spacing (1.4px to 2px) from the original reference is dropped so Hungarian button labels scan naturally at a glance.
4. **Brand mark (R-23):** circular `#1ed760` monogram badge with `#000000` `"SZ"` initials (matching the inline SVG favicon); decorative left stripe removed.

## Color Tokens (WCAG AA Verified)

All text pairings meet >= 4.5:1; UI borders and focus indicators meet >= 3.0:1.

| Token | Value | Role |
|-------|-------|------|
| `--bg` | `#121212` | Page background (Level 0) |
| `--surface` | `#181818` | Sidebar, quiz card, dialogs (Level 1) |
| `--surface-alt` | `#1f1f1f` | Inputs, option rows, secondary pills |
| `--surface-elev` | `#252525` | Selected option, active navigation row |
| `--surface-hover` | `#2a2a2a` | Hover background for interactive rows |
| `--border-subtle` | `#363636` | Dividers and quiet container edges |
| `--border-control` | `#7c7c7c` | Outlined controls and input focus rings (>= 3.67:1 on surfaces) |
| `--text` | `#ffffff` | Primary text and headings |
| `--text-secondary` | `#cbcbcb` | Explanations and supporting prose |
| `--text-muted` | `#b3b3b3` | Labels, counts, inactive links, hints |
| `--accent` | `#1ed760` | Primary CTA, active progress fill, focus outline, correct border |
| `--accent-hover` | `#3be477` | Hover fill for primary green pill |
| `--on-accent` | `#000000` | Text and monogram on `#1ed760` (10.94:1) |
| `--ok-bg` | `#11291a` | Graded correct surface tint |
| `--ok-text` | `#9bf0b5` | Graded correct text |
| `--danger` | `#f3727f` | Error border, destructive action border/text |
| `--danger-bg` | `#2e1619` | Graded wrong surface tint |
| `--danger-text` | `#ffb3ba` | Graded wrong text |
| `--warn` | `#ffa42b` | Missed correct answer / due count indicator |
| `--warn-bg` | `#2c200e` | Missed correct option tint |
| `--warn-text` | `#ffd08a` | Missed correct option text |
| `--info` | `#539df5` | Multi-select notice tag and informational links |

## Elevation & Depth

Shadows act as elevation markers on dark backgrounds rather than decoration on every element:

- **Base (Level 0):** `#121212` flat.
- **Card (Level 1):** `#181818` with `0 8px 8px rgba(0, 0, 0, 0.3)` (`--shadow-card`) on the primary quiz card.
- **Dialog / Drawer (Level 3):** `#181818` with `0 8px 24px rgba(0, 0, 0, 0.5)` (`--shadow-dialog`).
- **Inset Control Border:** `0 1px 0 rgb(18, 18, 18), inset 0 0 0 1px rgb(124, 124, 124)` (`--shadow-input-inset`) on the pill search input.

## Typography

No external fonts or CDNs are loaded (static GitHub Pages compatibility):

- **UI & Body:** `"Helvetica Neue", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif`.
- **Mono (numeric telemetry, keycaps, formulas only):** `ui-monospace, "Cascadia Code", Consolas, monospace` with `font-variant-numeric: tabular-nums`.
- **Hierarchy:** `1.05rem` bold sidebar app title (`<h1>`), `clamp(1.2rem, 2.5vw, 1.55rem)` bold question prompt (`<h2>`), `1rem` body/options, `0.875rem` buttons and navigation, `0.78rem` metadata labels. Normal sentence casing throughout.

## Radii & Layout

- **Radii:** `4px` metadata tags, `8px` quiz card / answer cards / explanation panels / dialogs, `500px` search input, `9999px` pill buttons & source chips, `50%` circular monogram & icon close button.
- **Breakpoints:**
  - **Mobile (`< 640px`):** compact top bar with labeled `Menü` button opening a slide-over drawer (`min(304px, 86vw)`), 2x2 summary strip, stacked full-width 48px pill quiz actions, keyboard hint hidden on touch.
  - **Tablet (`640px - 895px`):** compact top bar + slide-over drawer, 1x4 summary strip, horizontal quiz action row, 720px max content width.
  - **Desktop (`>= 896px`):** 296px fixed scrollable left sidebar + focused workspace (max 780px); `Fókusz mód` button collapses the sidebar into full-width study mode.

## Interaction & State Rules

- Enabled controls use `cursor: pointer`; disabled controls use `cursor: not-allowed`.
- Focus indicator: `3px solid #1ed760` with `2px` offset on `:focus-visible`.
- Every status (selected, correct, wrong, missed, empty, error) pairs color with shape, icon, or explicit Hungarian text.
- Pre-grading selection uses a crisp white border (`#ffffff`) and `#252525` fill so it never looks like a green graded answer.
- Zero external assets, zero emojis, zero em dashes.
