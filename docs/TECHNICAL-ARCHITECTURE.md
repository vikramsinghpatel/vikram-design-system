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

## Theme contract

The portal sets:
- data-theme="light" | "dark" on the application theme boundary (provider wrapper or app root).
- data-brand="<product-key>" for product-level overrides, scoped to the same boundary.

Product applications set these attributes at the application root to scope themes independently. Raw palette values feed semantic tokens; components consume semantic roles only. Shared scales include spacing (4px base), radius, elevation and motion. Theme tokens must be CSS variables; components consume semantic Tailwind utilities rather than hardcoded brand colors.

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
