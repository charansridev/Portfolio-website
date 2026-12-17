# Portfolio design reference

This document describes the implemented portfolio and guides future visual changes. The original portfolio colors and styling have been restored at the owner’s request.

## Visual direction

A dark developer portfolio with dot-matrix headings, a grayscale portrait, fine grid lines, translucent panels, and restrained color accents. Terminal-style labels organize the content into INIT, SPECS, RELEASES, and TELEMETRY. Preserve the current layout, project content, navigation, canvas interaction, and project detail flow when changing colors.

## Technology and component rules

- React 19, Vite 8, JavaScript/JSX, and Tailwind CSS v4 through PostCSS.
- `@/*` maps to `src/*`.
- shadcn/ui uses `radix-nova`, `tsx: false`, and `rsc: false`.
- Spell UI uses the `@spell` registry. `PopButton` is installed in `src/components/pop-button.jsx` but is not displayed in the portfolio.
- Install only components needed by the design. Keep existing custom components and dependencies.
- See [UI component setup](docs/ui-components.md) for installation commands and integration details.

## Original color palette (restored)

| Role | Value |
| --- | --- |
| Page and canvas | `#000000` |
| Background / card surface token | `#141313` |
| Lowest surface | `#0E0E0E` |
| Surface levels | `#1C1B1B`, `#201F1F`, `#2A2A2A`, `#353434` |
| Headings / primary | `#FFFFFF` |
| Base text | `#E5E2E1` |
| Secondary text token | `#C4C7C8` |
| Brand accent | `#E51912` |
| Secondary container | `#D30004` |
| Secondary | `#FFB4A9` |
| Outline / outline variant | `#8E9192` / `#444748` |
| Code panels | `#121212` |
| Scrollbar thumb | `#333333` |

Original white-opacity text and borders, translucent black overlays, and 3%-white glass panels are restored. The status dot and project detail accents use the original red. Project cards cycle through red `#E51912`, teal `#00D4AA`, amber `#F5A623`, purple `#7C5CFF`, orange `#FF6B35`, and cyan `#00B4D8`.

## Typography

| Role | Family | Configured size / behavior |
| --- | --- | --- |
| Display and section headings | DotGothic16 | Dot-matrix appearance |
| Hero name | DotGothic16 | 64px; 100px at `md`; 120px at `xl`; tight tracking |
| `headline-xl` | DotGothic16 | 48px / 1.1, weight 400 |
| `headline-lg` | DotGothic16 | 32px / 1.2, weight 400 |
| `headline-md` | DotGothic16 | 24px / 1.2, weight 400 |
| `body-md` | Inter | 16px / 1.5, weight 400 |
| `body-lg` | Inter | 18px / 1.6, weight 400 |
| `label-caps` | Inter | 12px / 1, weight 600, 0.1em tracking |
| Navigation, metadata, code | System monospace | Small uppercase labels and technical details |
| Optional shadcn typography | Geist Variable | Opt-in `font-shadcn` / `font-heading` |
| Spell Pop Button | Inter | `font-pop`; optional DynaPuff is not installed |

Utility classes on individual components can override the configured sizes. Do not replace existing typography as part of a palette-only change.

## Layout and geometry

- Fixed 64px header with a translucent black background and bottom border. Desktop section navigation appears from `md` upward.
- Hero uses a centered `max-w-6xl` container, stacked content on smaller screens, and two columns at `lg`. Portrait width is capped at 400px.
- Releases use one column by default, two at `md`, and three at `lg`, with a 24px gap.
- Theme spacing tokens: 8px unit, 24px container padding, 24px gutter, 32px margin, and 1px grid line. Sections also use their own responsive padding.
- Custom radii: default 16px, `lg` 32px, `xl` 48px, and `full` 9999px. `rounded-2xl` still uses Tailwind's default 16px; the current radius scale is intentionally documented as implemented, not normalized.
- Keep thin separators, pill tags, generous section spacing, and the existing responsive ordering.

## Motion and interaction

- Background canvas: white dots on black, 15px spacing, 1.5px dot diameter, and a 150px pointer influence radius. Opacity increases near the pointer.
- Project cards lift on hover, reveal an accent stripe and glow, and scale slightly on press. Transitions commonly last 300–500ms.
- Navigation tracks the active section. Project selection uses URL hashes, with a return action to Releases.
- Pop Button has a push-down active state and supports Radix `asChild` composition.
- Color changes must cover default, hover, active, focus, selection, and disabled states. Preserve visible keyboard focus and account for reduced-motion preferences when introducing new animation.

## Theme ownership

| File | Responsibility |
| --- | --- |
| `tailwind.config.js` | Existing portfolio color, spacing, radius, and typography tokens |
| `src/index.css` | Global body, glass, grid, status dot, scrollbar, and added shadcn semantic variables |
| `index.html` | Initial `dark` class and font links |
| `src/main.jsx` | Geist asset import; application entry |
| `src/components/CanvasBackground.jsx` | Original black background and white canvas dots |
| `src/components/Releases.jsx` | Project accent array and card interaction colors |
| `src/components/ProjectDetailsPage.jsx` | Original red accents, shadows, and dark code panels |
| Other portfolio components | Original white/black opacity utilities and semantic tokens |
| `components.json` | Component generator settings and Spell registry |

shadcn semantic variables coexist with the portfolio theme. The existing `background`, `primary`, `secondary`, and radius utilities retain their Tailwind configuration values. Global shadcn body/font/border resets were omitted. Changing a shadcn variable alone will therefore not recolor the entire portfolio.

## Color change workflow

1. Choose the new background, foreground, brand accent, and supporting surface colors. Decide whether the six project accents should remain varied.
2. Update the relevant semantic palette and replace affected literal colors consistently, including RGB glow values and canvas drawing colors.
3. Keep brand accent and error/destructive states separate. Do not recolor assets or all Spell color variants through a global text replacement.
4. If switching to a light palette, explicitly update white/black opacity utilities, canvas dots, borders, scrollbars, and the root dark class as well as theme variables.
5. Check text contrast, keyboard focus, hover and pressed states on the actual surfaces. Dim metadata and saturated accent text need particular attention.
6. Check the home page and project details at mobile and desktop widths; verify navigation and project links. Run the production build and lint after implementation.
7. Update this document with the approved palette and actual implementation changes.

## Current status

The palette experiments were reverted. Original portfolio components and Tailwind configuration are restored. The shadcn/Spell UI setup and unused Pop Button remain available; no layout or functionality changes were introduced.
