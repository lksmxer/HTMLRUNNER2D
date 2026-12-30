# Szakma Sztár Gyakorló Design Direction (Evidence-Based Material 3 Expressive)

Identity: Szakma Sztár Gyakorló is an offline-first exam-prep web app, PWA, and Capacitor Android APK covering two OSZTV tracks (**1,704 questions** total): **Infokommunikációs hálózatépítő és -üzemeltető** (`730`) and **Informatikai rendszer- és alkalmazás-üzemeltető technikus** (`974`). It keeps KineticLog's Material You (Material 3 Expressive) tonal surface craft while tuning polarity, colors, contour curvature, reading measure, distraction-free focus, and daily goal pacing strictly to findings retrieved from PubMed, Europe PMC, and ClinicalTrials.gov.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

## Typography & Reading Measure (R-06)

- Bundled local variable `.woff2` fonts (`fonts/fonts.css`) for 100% offline web, PWA, and Android APK rendering (zero external font requests):
  - `Plus Jakarta Sans` (`500`, `600`, `700`) for headings, question prompts, card titles, and KPI numbers.
  - `Roboto Flex` (`400`, `500`, `600`, `700`) for prose, navigation, labels, answer options, and metadata.
- Base body size is `16px` with `1.58` line height. Question prompts sit at `clamp(20px, 2.4vw, 24px)` (`max-width: 56ch`, `line-height: 1.38`), options at `16px` (`max-width: 62ch`, `line-height: 1.5`, `overflow-wrap: anywhere`), and explanations at `15.5px` (`max-width: 62ch`, `line-height: 1.65`) inside a `680px` Practice column (`PMID 33898909`, `PMID 29866314`, `PMID 33652273`, `PMC7720185`).
- Zero monospace fonts and zero all-caps wide-tracked eyebrow labels. Numeric counters and schedules use proportional `tabular-nums`.

## Palette System & Polarity (R-01, R-21, R-25, R-29)

Default startup mode is **Világos + Zsálya zöld** (warm low-glare positive polarity paper) for sharper visual acuity and proofreading in lit environments (`PMID 23654206`, `PMID 19562598`, `PMID 33898909`, `PMC10512131`, `PMC6925951`). Dark mode stays one tap away for dim/evening sessions (`PMC12027292`, `NCT07340359`, `NCT07706231`). Root `color-scheme` starts as `light dark` and follows `<meta name="color-scheme">` synced by `theme.js`.

| Theme (mode) | Canvas | Track | Primary / On-Primary | Ink | Subtle | Key Border |
| --- | --- | --- | --- | --- | --- | --- |
| Sage Green (light, default) | `#f6f7f2` | `#eaeee5` | `#346334` / `#ffffff` | `#1a2018` | `#515b4e` | `#677063` |
| Sage Green (dark) | `#11140f` | `#1d211b` | `#a3d398` / `#0d3812` | `#e1e4da` | `#9ea698` | `#8c9388` |
| Pixel Blue (light) | `#f6f7fa` | `#eaeef5` | `#375687` / `#ffffff` | `#181d24` | `#505763` | `#6a707c` |
| Pixel Blue (dark) | `#111318` | `#1d2024` | `#aac7ff` / `#0a305f` | `#e2e2e9` | `#a0a4b0` | `#8e9099` |
| Purple (light) | `#fef7ff` | `#f3edf7` | `#6750a4` / `#ffffff` | `#1d1b20` | `#5e5966` | `#79747e` |
| Purple (dark) | `#141218` | `#211f26` | `#d0bcff` / `#381e72` | `#e6e0e9` | `#a8a1b2` | `#938f99` |
| Terracotta (light) | `#fff8f6` | `#fceae5` | `#8f4c38` / `#ffffff` | `#231917` | `#685550` | `#85736e` |
| Terracotta (dark) | `#1a110f` | `#271d1b` | `#ffb5a0` / `#561f0f` | `#f1dfda` | `#b69f99` | `#a08c87` |

Unified calm semantic feedback containers across all 4 accents (avoiding saturated alarm red in achievement contexts per `PMID 20001133`, `PMID 21564123`, `PMID 22808136`, always paired with icons and Hungarian labels):

- Light: Correct `#e3f2e6` / `#144d28` / `#266e3d`; Wrong (calm clay) `#f6eae5` / `#693122` / `#994c38`; Missed/Due `#f7edd8` / `#663e06` / `#8a560c`.
- Dark: Correct `#17271c` / `#a4e4a5` / `#7dcc80`; Wrong (calm clay) `#2d201c` / `#f2cbc0` / `#d49684`; Missed/Due `#2c2316` / `#f7d494` / `#e6b96c`.

## Elevation, Soft Contours, and Radius Ladder (R-10, R-11, R-12, R-13)

- Borderless Material 3 tonal hierarchy (`--canvas` -> `--surface-low` -> `--surface-track` -> `--surface-toggle` -> `--surface-highest`) with `color-mix(in oklab, ...)` blending separates surfaces cleanly.
- Soft curved contours are preferred over sharp corners (`PMID 16913943`, `PMID 17462678`, `PMC4975689`, `PMC4603793`):
  - Quiz card (`.quiz-card`) and dialogs: `28px`.
  - Standard cards (`.m3-card`, `.goal-card`): `24px`.
  - Feedback surface (`.quiz-feedback`): `22px`.
  - KPI cards, theme preview cards, starter tip, eye-break banner, `.status-toast`, and mobile `.track-switcher`: `20px`.
  - Answer option rows, explanation surfaces, mobile `.track-btn`, and M3 Extended FABs: `18px` / `16px`.
  - Goal stepper and date inputs: `14px` (`min-height: 44px`).
  - Checkboxes and keyboard key caps: `8px`.
  - Metadata tags, buttons, segmented tabs, nav pills, desktop `.track-switcher`/`.track-btn`, and search field: `9999px` stadium pills.
- Frosted backdrop blur (`.kinetic-frosted-bar`) is capped at **1 element** per view: the sticky top `<header>`. Bottom bars use solid `--surface-low`.
- Shadows appear only on floating chrome (`.shadow-up-bar`, `.m3-fab`, dialogs).

## Quiet Study Hierarchy, Track Switcher, Daily Goal, Focus Mode, and Responsive Layout

- **Exam Track Switcher (`.track-switcher-bar`):** Switches between `Infokomm. hálózatépítő` (`730`) and `Informatikai rendszerüzemeltető` (`974`) across Practice, Topics, and Progress (hidden in Settings and Focus Mode). Renders as a balanced 2-column grid on mobile (`320px`-safe, check icon hidden under `375px`) and a compact `9999px` stadium pill at `>= 640px`. Uses `.primary-container` / `.on-primary-container` for the active track.
- **Reduced extraneous load (`PMC5132380`, `PMC4456454`, `PMC11868410`):** Practice removes redundant eyebrows, live accuracy counters, duplicate search counts, zero-count weak badges, and duplicate status labels when a warning pill is visible.
- **Daily Goal without streaks (`PMID 38031724`, `PMID 30151970`, `PMID 34135654`, `PMID 27139205`, `PMID 33062495`, `PMID 17907866`):** Placed solely inside `Haladás` (`.goal-card`), tracking daily answered questions (`10`-`100`, default `20`) with an optional exam-date pacing calculator (`unmastered / daysLeft`). No streak counter appears anywhere; completion triggers a single subtle toast.
- **Fókusz mód (`F` / `Esc`):** Scoped to `Gyakorlás` (`html[data-focus="true"]`). Hides header, track switcher, mode tabs, tips, hints, footer, and bottom nav, keeping only the exit pill, quiz card, and bottom action bar docked at `bottom: 0`.
- **Optional 20-20-20 eye-rest cue:** Triggered strictly between questions after 20 minutes of continuous practice, toggleable in `Beállítások` (`#breakCueToggle`).
- **Narrow phone & landscape ergonomics:** Compact breakpoints handle `320px`-wide phones (no horizontal clipping on `.bottom-action-bar`, `.track-switcher`, or `.segmented-bar`) and mobile landscape (`max-height: 500px`, shrinking chrome and un-sticking header).

## Offline PWA & Android APK Assets

- `manifest.json` + cache-first `sw.js` (`szakmasztar-v2`) precache the app shell, both question banks (`questions.js`, `questions-rendszer.js`), bundled `.woff2` fonts, and Sage `SZ` squircle icons (`icons/`).
- Capacitor Android (`com.lksmxer.szakmasztar`, `"Szakma Sztár"`) ships adaptive Sage launcher icons, light/dark `Theme.SplashScreen` matching `#f6f7f2` / `#11140f`, zero `INTERNET` permission, hardware Back navigation, and native Share/Save JSON export.

## Brand Mark, Icons, and Copy (R-02, R-04, R-15, R-16, R-23)

- `BrandMark` renders a geometric `SZ` squircle bound to active CSS tokens alongside a dynamic SVG favicon matching the selected theme and accent.
- Stroke icons always pair with visible text or `aria-label` names; zero decorative emojis, zero em dashes, zero fabricated stats, and sole creator attribution (`Erdővölgyi Bendegúz`).
