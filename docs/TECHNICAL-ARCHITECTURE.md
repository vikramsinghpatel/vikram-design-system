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
- `ThemeProvider` supports `defaultAppearance`, `defaultBrand`, `storageKey`, `persist` and typed `themeTokens`. Persistence can be disabled so the consuming application can own its own preference storage. Independently persisted theme boundaries must use unique storage keys; nested previews or embedded product surfaces should normally disable persistence.
- System appearance follows `prefers-color-scheme` and responds to operating-system changes.
- The portal bootstraps saved appearance before the first paint. Consumers that need flash-free initial rendering must set their theme attributes before mounting React (or through their framework's server-rendered document).

Product applications set the theme attributes at their application root to scope themes independently. Raw palette values feed semantic tokens; components consume semantic roles only. The provider's inline semantic token overrides take precedence within its own boundary.

## Styling contract

- Tailwind utilities are the default.
- CSS custom properties are the source for runtime theme values.
- Plain CSS is allowed for complex selectors, keyframes or browser-specific behaviour.
- No SCSS.
- Avoid arbitrary values when a semantic token exists.

## Foundation usage guidance

- **Typography:** Use the DM Sans family and the defined size, weight and line-height scales. Display and page headings use the larger 2xl–5xl roles; body copy uses base/sm; labels use xs; captions and dense metadata use xs-compact/2xs; 3xs is reserved for non-essential micro metadata such as keyboard hints. Establish hierarchy with semantic text roles; do not use typography size alone to communicate meaning.
- **Spacing and layout:** Use the 4px-based spacing scale. Prefer content-width tokens and mobile-first layouts. The shared breakpoint reference is 640, 768, 1024, 1280 and 1536 CSS px; breakpoints are guidance, not a reason to force every component to change at every threshold.
- **Shape and elevation:** Use the radius scale consistently. Prefer borders and surface contrast for ordinary grouping; reserve elevation tokens for raised and overlay layers.
- **Iconography:** Use Material Symbols Rounded in the portal, at 16, 20 or 24px. The default icon style uses the outlined/zero-fill axis; reserve filled icons for meaningful selected or active states. Decorative icons must be hidden from assistive technology; icon-only controls require an accessible name. Product icon sets may be adapted by the consuming application without changing component behaviour.
- **Motion:** Use the fast/base/slow duration and standard easing tokens for purposeful feedback. Respect `prefers-reduced-motion`; the reduced-motion stylesheet removes non-essential transition and animation duration.
- **Focus and interaction:** Keep focus visibility independent of brand customisation. Use the semantic focus token with the 2px focus-ring width and 2px offset tokens; do not remove the browser outline without an equivalent replacement. Use the hover and active semantic roles for pointer/pressed feedback, a primary-tinted selected surface for selection, and the disabled opacity token without relying on opacity alone to communicate state. Validation feedback uses success, warning and danger roles with matching on-colour tokens; never communicate validation by colour alone.
- **Content and localisation:** Avoid fixed-height text containers. Allow long labels and translated copy to wrap. Use CSS logical properties for directional spacing and alignment in reusable library code. The consuming product owns locale selection and should format dates, times, numbers and currency with `Intl.DateTimeFormat`, `Intl.NumberFormat` or its locale-aware domain equivalent rather than hardcoding display formats in shared patterns.
- **Responsive behaviour:** Design from 320 CSS px upward. Validate wrapping, target size, keyboard operation and content order at narrow widths and at zoom; do not rely on viewport width alone to hide essential content.

## Baseline semantic contrast evidence

The following sRGB contrast ratios were calculated from the canonical token values as a foundation-level check. They cover the default foreground/action/feedback roles and built-in brand action colours against their intended base surfaces; they are not a substitute for scanning every component, state, overlay or real-world content combination.

| Pair | Contrast ratio |
|---|---:|
| Light foreground on background | 17.72:1 |
| Light secondary foreground on background | 4.83:1 |
| Light focus blue on background | 5.17:1 |
| Light success / warning / danger on background | 5.02:1 / 4.92:1 / 6.47:1 |
| Dark foreground on background | 17.16:1 |
| Dark secondary foreground on background | 7.36:1 |
| Dark focus blue on background | 10.46:1 |
| Dark success / warning / danger on background | 10.82:1 / 12.32:1 / 6.82:1 |
| Ocean white action text on brand primary | 6.70:1 |
| Forest white action text on brand primary | 5.48:1 |
| Default appearance-specific focus colour against light / dark base | 5.17:1 / 10.46:1 |

These values exceed WCAG AA text contrast for the listed text pairs and the 3:1 non-text contrast threshold for the listed focus-colour pairs. The token generator now checks foreground/background, secondary text, primary and status on-colour pairs, and text contrast on hover/selected surfaces, primary and secondary default/hover/pressed states, status on-colours, plus focus/background and focus/hover-surface contrast for every built-in brand in both light and dark themes; a failed pair blocks the production build. Brand identity does not override the focus colour by default: focus remains appearance-specific to preserve contrast. Phase 3 and Phase 7 must still test actual component states, borders, disabled controls, overlays, data visualisations and every supported theme combination.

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
