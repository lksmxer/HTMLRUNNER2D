# Szakma Sztár Gyakorló Design Direction (Material 3 Expressive)

Identity: Szakma Sztár Gyakorló is a local-first exam-prep web app for the **Infokommunikációs hálózatépítő és -üzemeltető** OSZTV exam, modeled directly on KineticLog's Google Material You (Material 3 Expressive) tonal surface system, warm geometric humanist typography, four switchable accent themes, and thumb-friendly bottom navigation.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

## Typography (R-06)

- `Plus Jakarta Sans` (`500`, `600`, `700`) for page headings, question prompts, card titles, and KPI numbers.
- `Roboto Flex` (`400`, `500`, `600`, `700`) for prose, navigation, labels, answer options, and metadata.
- Offline fallback stack: `system-ui, -apple-system, sans-serif`.
- Zero monospace fonts and zero all-caps wide-tracked eyebrow labels anywhere in the UI. Numeric counters, progress ratios, and review schedules use proportional `tabular-nums` so numbers never jitter.

## Palette System (R-01, R-21, R-25, R-29)

Authentic Material 3 tonal surface ladders in both Dark (default) and Light modes, plus four selectable Material You accents in `Beállítások`: **Purple** (default), **Pixel Blue**, **Sage Green**, and **Warm Terracotta**.

| Theme (mode) | Canvas | Track | Primary / On-Primary | Ink / Track | Subtle / Track | Key Border / Track |
| --- | --- | --- | --- | --- | --- | --- |
| Purple (dark) | `#141218` | `#211f26` | `#d0bcff` / `#381e72` | `#e6e0e9` | `#a8a1b2` | `#938f99` |
| Purple (light) | `#fef7ff` | `#f3edf7` | `#6750a4` / `#ffffff` | `#1d1b20` | `#5e5966` | `#79747e` |
| Pixel Blue (dark) | `#111318` | `#1d2024` | `#aac7ff` / `#0a305f` | `#e2e2e9` | `#a0a4b0` | `#8e9099` |
| Pixel Blue (light) | `#f9f9ff` | `#ededf4` | `#415f91` / `#ffffff` | `#191c20` | `#585c66` | `#74777f` |
| Sage Green (dark) | `#11140f` | `#1d211b` | `#a3d398` / `#0d3812` | `#e1e4da` | `#9ea698` | `#8c9388` |
| Sage Green (light) | `#f7fbf1` | `#ecefe6` | `#3c6939` / `#ffffff` | `#191d17` | `#555e52` | `#72796e` |
| Terracotta (dark) | `#1a110f` | `#271d1b` | `#ffb5a0` / `#561f0f` | `#f1dfda` | `#b69f99` | `#a08c87` |
| Terracotta (light) | `#fff8f6` | `#fceae5` | `#8f4c38` / `#ffffff` | `#231917` | `#685550` | `#85736e` |

Graded answer semantic containers (always paired with icons and Hungarian labels):

- Dark: Correct `#16291c` / `#9be69b` / `#7dd87d`; Wrong `#331c1e` / `#f8c8c5` / `#f2b8b5`; Missed/Due `#2e2414` / `#fad38c` / `#f5c16c`.
- Light: Correct `#e3f4e7` / `#135229` / `#1b6d38`; Wrong `#fce8e6` / `#8c1d18` / `#b3261e`; Missed/Due `#fdf0d5` / `#6e4000` / `#8a5200`.

## Elevation, Surfaces, and Radius Ladder (R-10, R-11, R-12, R-13)

- Borderless Material 3 tonal hierarchy (`--canvas` -> `--surface-low` -> `--surface-track` -> `--surface-toggle` -> `--surface-highest`) separates content instead of heavy outlines or nested bordered boxes.
- Cards: `24px` (`.m3-card`). Dialogs and elevated panels: `28px` (`.m3-card-elevated`).
- KPI cards and theme preview cards: `20px`. Answer option rows and M3 Extended FABs: `16px` (`.m3-fab`).
- Source, topic, and status metadata tags: `10px`. Buttons, segmented tabs, nav pills, and search field: `9999px` stadium pills.
- Frosted backdrop blur (`.kinetic-frosted-bar`) is capped at **1 element** per view: the sticky top `<header>`. The sticky `BottomActionBar` and mobile M3 Navigation Bar (`76px` tall, `64x32` active pill) use solid `--surface-low`.
- Shadows appear only on floating chrome (`.shadow-up-bar`, `.m3-fab`, dialogs). Zero decorative glows, radial orbs, or background grids.

## App Shell & Navigation

- **4 destinations:** `Gyakorlás` (active quiz + sticky `BottomActionBar`), `Témakörök` (live search, source pills, 9 topic cards), `Haladás` (4 `MetricCard`s + 9-topic mastery breakdown), and `Beállítások` (Dark/Light/System cards, 4 Material You accent pills, JSON Export/Import/Reset, About/PubMed).
- Desktop (`>= 768px`): `64px` frosted top header with centered pill navigation tabs, `Módszer` tonal pill, and circular sun/moon toggle.
- Mobile (`< 768px`): compact frosted header + solid `76px` 4-column M3 Bottom Navigation Bar with `BottomActionBar` docked cleanly above it.

## Brand Mark, Icons, and Copy (R-02, R-04, R-15, R-16, R-23)

- `BrandMark` renders a geometric `SZ` squircle bound to CSS theme tokens (`--primary-container`, `--primary`, `--on-primary-container`) alongside a dynamically regenerated SVG favicon matching the active theme and accent.
- Clean stroke icons always pair with visible text or `aria-label` names; zero decorative emojis, zero em dashes, zero fabricated stats, and sole creator attribution (`Erdővölgyi Bendegúz`).
