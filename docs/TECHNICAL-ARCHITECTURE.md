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
