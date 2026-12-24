# Technical Architecture

## Initial repository strategy

Start with one repository and one Vite portal application. Keep source boundaries clean so shared packages can be extracted without premature monorepo complexity.

## Intended package boundaries

- tokens: core and semantic token definitions.
- themes: product brand and appearance-mode configuration.
- icons: icon naming and shared icon wrapper.
- components: production React components.
- patterns: composed reusable experiences.
- portal: documentation, playground and examples.

These are logical boundaries initially. Create publishable workspace packages when real consumers and stable APIs justify extraction.

## Token architecture

`tokens/tokens.json` is the canonical, machine-readable source for the design system's primitive palette, semantic colour roles, brand overrides, typography, spacing, sizing, radius, borders, opacity, motion, elevation, z-index and breakpoint scales.

- Primitive tokens describe raw palette values and are used only by theme definitions.
- Semantic tokens describe UI intent (background, surface, foreground, border, action, focus and feedback). Components consume semantic tokens, never primitive palette values.
- Brand overrides change brand identity roles without changing component source.
- Appearance themes map semantic roles for light and dark modes independently of brand identity.
- Component-specific tokens are intentionally not introduced by default. Add one only when a repeated component-level decision cannot be expressed clearly through a semantic token.

Run `npm run tokens:build` after editing the JSON source. The deterministic generator writes `src/styles/tokens.css`; `npm run tokens:check` verifies that generated CSS is current, and the production build fails on drift.

The generated stylesheet exposes the namespaced `--vds-*` contract. Existing `--ds-*`, `--space-*`, `--radius-*`, typography, elevation and z-index names remain as compatibility aliases mapped to the canonical tokens. New code must use the `--vds-*` contract or its semantic Tailwind utilities. Do not add new dependencies on legacy aliases.

## Theme contract

Brand identity and appearance are independent axes:
- `data-brand="<product-key>"` selects brand-level semantic overrides.
- `data-theme="light" | "dark"` selects the appearance mapping.
- Brand and appearance attributes are scoped to the same application boundary. Nested theme boundaries can override their own values without changing sibling product surfaces.
- The portal supports the built-in `default`, `ocean` and `forest` brand previews. A consuming product can use a custom brand key with `ThemeProvider themeTokens` semantic colour overrides; it does not need a component fork or a new selector in the shared stylesheet.
- `ThemeProvider` supports `defaultAppearance`, `defaultBrand`, `storageKey`, `persist` and typed `themeTokens`. Persistence can be disabled so the consuming application can own its own preference storage.
- System appearance follows `prefers-color-scheme` and responds to operating-system changes.
- The portal bootstraps saved appearance before the first paint. Consumers that need flash-free initial rendering must set their theme attributes before mounting React (or through their framework's server-rendered document).

Product applications set the theme attributes at their application root to scope themes independently. Raw palette values feed semantic tokens; components consume semantic roles only. The provider's inline semantic token overrides take precedence within its own boundary.

## Styling contract

- Tailwind utilities are the default.
- CSS custom properties are the source for runtime theme values.
- Plain CSS is allowed for complex selectors, keyframes or browser-specific behaviour.
- No SCSS.
- Avoid arbitrary values when a semantic token exists.

## Component contract

- React + TypeScript.
- Named exports.
- Typed props and native element prop extension where appropriate.
- Accessible native HTML first.
- Variants should be explicit and limited.
- Use a shared class composition utility.
- Avoid coupling components to the documentation portal.

## Quality gates

- TypeScript typecheck.
- Production Vite build.
- Keyboard and focus review.
- Light/dark contrast review.
- Reduced-motion review.
- Responsive viewport review.
- Component API and usage documentation.
- Product isolation test for theme overrides.

## Versioning and releases

Use semantic versioning once shared packages are published:
- Patch: compatible fixes.
- Minor: backward-compatible additions.
- Major: breaking API or token changes.

Document migration steps for breaking changes. Do not couple product release cadence to portal release cadence.

## Documentation portal architecture

The portal uses React Router with dedicated URLs. Top-level destinations live in the global header; the contextual sidebar contains the current section's secondary navigation. Component references use one route per component:

- `/components/:componentId`
- Component groups and ordering are centralized in `src/config/navigation.ts`.
- Each component page contains guidance and an editable React playground with a live output panel and copy action.

Keep route composition in `src/app/AppRoutes.tsx`, the global shell in `src/layouts/DocumentationLayout.tsx`, and page content in `src/pages/`. The root `src/App.tsx` should remain a thin provider/route entry point.

## Component source organization

Component implementations are grouped by responsibility under `src/components/ui/`:

- `actions/`
- `forms/`
- `feedback/`
- `data-display/`
- `navigation/`
- `overlays/`
- `layout/`
- `loading/`

Each category exposes a small `index.ts` barrel. The root `ui/index.ts` is the public import surface. Legacy flat module paths remain as compatibility re-exports while consumers transition to the category structure.

## Ecosystem coding standards

Apply these rules to new and modified code across components, patterns, templates and product consumers:

- Prefer semantic native HTML and one accessible control per logical input. Associate labels and help text; support keyboard, paste and browser autofill.
- Preserve a visible focus indicator for keyboard users. Avoid duplicate focus rings; do not globally suppress focus outlines. Use a clearly visible border or equivalent indicator when replacing the default.
- Keep shared behavior in reusable components with typed, documented APIs. Avoid duplicated implementations and premature abstractions.
- Use semantic tokens for colors, spacing and radii; support light/dark themes, responsive layouts and reduced motion.
- Keep patterns reusable and templates page-level. Remove unused previews and navigation entries together.
- Use stable keys, explicit types at public boundaries, and clean up effects and asynchronous requests.
- Before merging, run typecheck, production build and relevant automated accessibility and interaction tests. Review keyboard navigation, focus visibility, screen-reader labels, contrast and mobile behavior manually.
- Treat preview data as demonstration data; never imply a preview performs real authentication or transactions.
- Document breaking changes and verify consumers before changing shared APIs.
