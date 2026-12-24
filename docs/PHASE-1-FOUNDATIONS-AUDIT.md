# Phase 1 — Foundations, tokens and theming audit

**Audit date:** 24 December 2026  
**Repository:** `vikramsinghpatel/vikram-design-system`  
**Current documentation head:** `ad8eff1ed9b1aa4174834db8e0814106853955ee`  
**Code verification:** GitHub Actions run #469 on `8ea516d806b58bdf46d5821a45e969ee7680b894` — success  
**Result:** Foundation implementation and automated verification are complete. Manual visual review remains an explicit phase-exit gate.

## 1. Canonical token architecture

The source of truth is `tokens/tokens.json`. It defines:

- Primitive colour palette.
- Semantic colour roles for light and dark appearance.
- Default, Ocean and Forest brand mappings.
- Typography family, size, weight and line-height scales.
- Spacing, sizing, radius and border-width scales.
- Opacity and interaction tokens.
- Motion duration/easing, elevation, z-index and responsive breakpoints.

Token layers are intentionally:
1. **Primitive:** raw palette values, consumed by theme definitions.
2. **Semantic:** roles that describe UI intent; shared components consume these.
3. **Component-specific:** not added by default. Add one only when a repeated component requirement cannot be represented clearly by a semantic token.

The generated stylesheet is `src/styles/tokens.css`. Run:

```bash
npm run tokens:build
npm run tokens:check
```

The production build runs `tokens:check` before TypeScript and Vite. The generator validates required groups, light/dark semantic-role parity, primitive references, brand role validity and semantic contrast. A stale generated stylesheet or failed contrast check blocks the build.

The generated stylesheet can be imported independently of `src/index.css`; the portal's global stylesheet imports Tailwind and then the generated token stylesheet. This is a token-consumption boundary, not yet a distributable package—the package work belongs to Phase 2.

## 2. Naming, compatibility and component audit

- New canonical variables use the `--vds-*` namespace.
- Existing `--ds-*`, `--space-*`, `--radius-*`, typography, elevation and z-index names are mapped to canonical variables as compatibility aliases.
- New implementation code should use canonical tokens or semantic Tailwind utilities; do not introduce new dependencies on legacy aliases.
- All 33 TSX implementation files under `src/components/ui/` were scanned for raw hex colours and arbitrary colour utilities. No raw product colour literals or arbitrary colour classes were found.
- Compact metadata typography was tokenised (`3xs`, `2xs`, `xs-compact`) and migrated in the shared components. The large spinner's 3px border was normalised to the shared 2px border scale.
- A few contextual geometry values remain where no shared semantic token currently exists (for example, fixed widths inside date controls and responsive dialog sizing). These are not product-brand colours; do not create one-off global tokens for isolated dimensions without a repeated need.

## 3. Themes, brands and scope

Brand identity and appearance are independent:
- `data-brand` selects the product brand.
- `data-theme` selects light or dark semantic mappings.
- Both are scoped to the application boundary. Explicit light and dark selectors ensure a nested provider resets inherited theme values instead of accidentally inheriting its parent's brand/appearance.
- Built-in brands: `default`, `ocean`, `forest`.
- Custom products can pass typed semantic colour overrides through `ThemeProvider themeTokens` without editing shared component source.
- Focus colour remains appearance-specific by default; a brand must not override it with its primary colour unless it validates the focus contrast in every appearance.
- `ThemeProvider` supports `defaultAppearance`, `defaultBrand`, `storageKey`, `persist` and typed `themeTokens`. Use unique storage keys for independently persisted theme boundaries, or disable persistence for embedded/nested surfaces.
- System preference tracks `prefers-color-scheme`. The portal applies saved theme attributes before React mounts to avoid an initial appearance flash. A consuming application that needs flash-free startup must bootstrap its own theme attributes before mounting React.
- SSR/hydration compatibility is not part of the current v1 support target; do not claim it until a server-rendered consumer is tested.

The Branding page now contains a nested Acme product-theme preview. It demonstrates a custom brand surface inside the portal without changing the portal's own theme.

## 4. Contrast validation

The generator enforces the following semantic token pairings for every built-in brand in both light and dark appearance:

- Primary and secondary foreground on their default, hover and pressed surfaces.
- Body and secondary text on background, hover and selected surfaces.
- On-primary and on-status colours on primary/success/warning/danger backgrounds.
- Focus indicator against the base and hover surfaces.

Calculated baseline examples (sRGB):
- Light foreground/background: 17.72:1; secondary text/background: 4.83:1.
- Dark foreground/background: 17.16:1; secondary text/background: 7.36:1.
- Ocean white action text/primary: 6.70:1.
- Forest white action text/primary: 5.48:1.
- Appearance-specific focus/base: light 5.17:1; dark 10.46:1.

The automated gate checks semantic token pairings, not every rendered component, disabled state, overlay, data visualisation or real content combination. Those broader checks remain in Phases 3 and 7. The manual visual and assistive-technology review is still required before closing this phase.

## 5. Foundation guidance documented

- DM Sans typography roles, size/weight/line-height scale and compact metadata roles.
- 4px spacing scale, sizing/content-width references and mobile-first breakpoints (640, 768, 1024, 1280, 1536px).
- Material Symbols Rounded sizing (16/20/24px), default zero-fill/outlined axis and filled active-state guidance.
- Radius, border, elevation, motion duration/easing and reduced-motion behaviour.
- Focus, selection, disabled, hover, pressed and validation-state conventions.
- Long-text wrapping, CSS logical properties, RTL-aware implementation guidance and locale-aware date/number/currency formatting responsibilities.

The Foundations, Tokens and Branding portal pages read or describe the canonical system. `TokensPage` renders directly from `tokens/tokens.json`.

## 6. Automated verification evidence

GitHub Actions run #469, commit `8ea516d806b58bdf46d5821a45e969ee7680b894`:
- Token generation/drift check: passed.
- TypeScript typecheck and Vite production build: passed.
- Playwright browser and accessibility smoke tests: passed.
- **48 Playwright tests passed**.
- Responsive overflow coverage includes 320, 360, 390, 768, 1280 and 1440 CSS px.
- Tests cover saved appearance pre-bootstrap, appearance switching, nested brand/appearance isolation, custom product theme preview and semantic dark-mode tokens.

The subsequent commit `ad8eff1ed9b1aa4174834db8e0814106853955ee` changed documentation only.

## 7. Remaining phase-exit action

**Implementation and automated gates: complete.** Before checking the final Phase 1 exit criterion, perform a manual browser review after pulling the changes:

1. Switch between light, dark and system appearance.
2. Preview Default, Ocean and Forest brands in both light and dark modes.
3. Confirm the nested Acme preview keeps its own brand while the surrounding portal remains unchanged.
4. Check text, primary/secondary actions, focus indicators, status colours and selected surfaces visually.
5. Check the portal at 320px and desktop widths, and verify long labels wrap without clipping.

Record any visual mismatch before closing Phase 1. Do not treat the automated token contrast gate as full WCAG conformance or as a replacement for the component-level review in later phases.
