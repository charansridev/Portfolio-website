# shadcn/ui and Spell UI

The existing React/Vite app uses the official `radix-nova` preset with JavaScript output (`tsx: false`) and no React Server Components. `@/*` resolves to `src/*` in both `jsconfig.json` and Vite's ESM configuration.

Add a shadcn component:

```sh
npx shadcn@latest add <component-name>
```

Add a Spell UI component:

```sh
npx shadcn@latest add @spell/<component-name>
```

`components.json` registers `@spell` at `https://spell.sh/r/{name}.json`. Pop Button is already installed, without being rendered anywhere in the portfolio:

```jsx
import { PopButton } from '@/components/pop-button'

<PopButton color="violet">Button</PopButton>
```

The official registry source imports `@radix-ui/react-slot` but does not declare it in its dependency list, so it is explicitly installed here. `src/lib/utils.js` re-exports the current shadcn initializer's `cn` utility. Future registry components should also be checked for undeclared dependencies.

## Styling compatibility

- Tailwind v4 continues through the existing PostCSS configuration. The CLI's `tailwind.config` field is empty as required for v4; the existing JavaScript theme remains loaded by `@config` in `src/index.css`.
- shadcn's animation styles, semantic tokens and dark variant are available. Existing background, primary and secondary utility colors and border radii retain the portfolio's values. New components inherit these customizations rather than replacing the portfolio theme.
- The initializer's universal border/outline rules and body/html resets were omitted to preserve existing styling.
- Nova's Geist font is bundled through `src/main.jsx` so Vite resolves its font assets. It is opt-in through `font-shadcn` or `font-heading`; existing typography stays unchanged.
- Pop Button uses the existing Inter font via `font-pop`. Spell's optional DynaPuff font is not required.
- Review CSS changes when adding components or applying another preset; do not rerun initialization over the customized theme.

## Verification

`npm run build` checks the portfolio. `npm run lint` currently reports two existing warnings in Header and Specs. Initial setup also separately bundled and server-rendered Pop Button (including Radix `asChild`) and compared existing body, typography, color and radius CSS rules against the original stylesheet.

Official references: [Vite setup](https://ui.shadcn.com/docs/installation/vite), [components.json](https://ui.shadcn.com/docs/components-json), [CLI](https://ui.shadcn.com/docs/cli), [Pop Button](https://spell.sh/docs/pop-button).

The original portfolio palette is restored and documented in [design.md](../design.md). The shadcn/Spell UI integration remains available; layout and typography remain unchanged.
