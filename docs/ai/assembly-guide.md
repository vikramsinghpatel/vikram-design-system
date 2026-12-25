# AI assembly guide

This guide describes how to assemble a consuming frontend from the repository without introducing a second design system.

## 1. Choose the experience boundary

| Need | Start with |
|---|---|
| Shared application chrome and navigation | ApplicationShell |
| Consistent page heading, actions, content width and optional aside | PageLayout |
| Data-heavy operational workflow | A matching pattern in src/patterns/catalog.ts |
| Complete dashboard or public service portal page | Dashboard or Service Portal template |
| Searchable CRUD workspace with selected-record detail and create/edit | Records workspace template |
| Account and workspace preferences with section navigation | Settings workspace template |
| Sign-in, registration or account recovery | The matching authentication template |
| Marketing page section | A matching Marketing pattern |
| Primitive interaction or display element | The matching UI component |

Do not use a workflow pattern as a complete application shell. Do not use a page template when only a focused component or pattern is needed.

## 2. Assemble the consuming application

1. Create the target application's React + TypeScript project and its own route structure.
2. Copy the selected UI component source library and required non-UI dependencies into the target application's source tree.
3. Copy the required token/theme foundation: the token CSS generated from tokens/tokens.json, the theme provider, and any required global Tailwind setup.
4. Wrap the consuming application in its theme provider and choose the intended default appearance and brand.
5. Add the selected application shell and page layout.
6. Compose the route content from existing components, patterns and templates.
7. Replace sample data and preview-only interactions with the target application's real state, API and authorization boundaries.
8. Add route-level loading, empty, error, not-found and forbidden states as required by the product.
9. Run the consuming application's own lint, typecheck, tests and production build.

The repository's portal is a catalogue and preview environment. It is not a runtime dependency of the consuming project.

## 3. Reuse a component

1. Find the component in the component catalogue and read its usage guidance.
2. Inspect its canonical implementation under src/components/ui/.
3. Copy the selected component implementation and any required non-UI dependencies.
4. Use the component's documented props and semantic contract.
5. Keep the selected example free of imports for other design-system UI components.
6. Use the shared token/theme foundation rather than adding local hard-coded theme values.

## 4. Reuse a pattern

1. Find the pattern ID and boundary in src/patterns/catalog.ts.
2. Read its canonical implementation in src/patterns/modules/ or src/components/MarketingPatterns.tsx.
3. Confirm the preview mapping in src/patterns/registry.tsx and source mapping in src/lib/sourceCatalog.ts.
4. Copy the selected pattern implementation and its required non-UI local dependencies.
5. Replace sample data, validation and local preview state with the consuming product's contracts.
6. Preserve the pattern's stated boundary; combine it with other patterns only through explicit composition.

## 5. Reuse a page template

1. Select the template from templateGroups in src/config/navigation.ts.
2. Inspect its preview and implementation under src/pages/.
3. Confirm source retrieval in src/lib/sourceCatalog.ts.
4. Copy the selected template implementation, required shell/layout source and non-UI dependencies.
5. Connect real routing, authentication, form validation and API operations in the consuming app.
6. Do not mistake a successful local preview interaction for a persisted business operation.

## 6. Theme and token changes

- Edit tokens/tokens.json, never the generated src/styles/tokens.css.
- Run npm run tokens:build to regenerate the CSS.
- Run npm run tokens:check to verify generated output is current.
- Use ThemeProvider for appearance (light/dark/system) and supported brand selection.
- Verify contrast and focus visibility for every supported appearance/brand combination affected by a token change.

## 7. Keep the catalogue in sync

When adding or renaming an item, update its relevant catalogue, preview and source lookup records together:
- Components: src/config/navigation.ts, component docs, public exports and src/lib/sourceCatalog.ts.
- Patterns: src/patterns/catalog.ts, src/patterns/registry.tsx and src/lib/sourceCatalog.ts.
- Templates: src/config/navigation.ts, template previews and src/lib/sourceCatalog.ts.

The source lookup registry is a routing layer; it is not the implementation source of truth. The component, pattern or template implementation remains canonical in its own source file.

## 8. Validation and honest status

Run npm run build in this repository after foundation changes. It includes token validation, source-contract tests, lint, TypeScript and Vite build.

The production build runs token, source-contract, lint, type and Vite checks. CI also runs Playwright interactions in Chromium, Firefox and WebKit, plus axe-core scans in Chromium across all supported brand/appearance combinations and the key catalogue routes. These checks do not prove screen-reader output or full WCAG conformance. Use docs/testing/foundation-interaction-test-plan.md for manual assistive-technology and visual verification.

## 9. Validate a clean consumer assembly

Run `npm run test:foundation` (also included in `npm run build`). The consumer assembly test creates a temporary application outside the portal source tree and copies only the selected foundation files:

- ApplicationShell and PageLayout
- ThemeProvider and the canonical token JSON / generated token CSS
- Tailwind global styles
- Consumer-owned dashboard, customer list/create and sign-in routes, plus the copied Records and Settings page templates and canonical list-detail pattern
- Consumer-owned CRUD form and sign-in flows, clearly marked as preview-only (no backend persistence or authentication provider)

The fixture writes its own package manifest and Vite configuration, generates a fixture-owned package-lock.json, then runs a real clean `npm ci`. TypeScript and Vite are executed from the fixture's own node_modules—not the design-system repository's dependencies. Its source imports must resolve within the fixture or from declared packages; it must not import the design-system repository at runtime. The temporary fixture, lockfile and build output are removed after the test.

This verifies clean dependency installation and production compilation for a representative copied foundation plus consumer-owned dashboard, CRUD form and sign-in workflows. It does not prove browser interaction, backend persistence, real authentication, responsive visual quality or assistive-technology behavior.


## 10. Start from a project-family recipe

Use `src/config/projectProfiles.ts` as the canonical machine-readable assembly map. Select the closest profile before choosing individual patterns:

| Profile | Start point | Main route families |
|---|---|---|
| `saas-admin` | Dashboard | Overview, records, create/edit, team, settings |
| `ecommerce-marketplace` | Service Portal shell as a starting chrome example | Catalogue, checkout, orders, billing, support |
| `public-service-portal` | Service Portal | Service discovery, application, request tracking, review |
| `marketing-site` | Marketing sections | Home, pricing, contact |
| `internal-operations` | Dashboard | Queue, approvals, audit, integrations |

A profile is an assembly recipe, not a prebuilt application or a promise that its routes already exist. It references canonical patterns and templates, defines route intent and required system states, and lists integrations that remain the consuming application's responsibility. Route entries may include an optional `template` ID when a complete page template is the preferred starting point; the SaaS admin profile uses the Records workspace for `/records` and the Settings workspace for `/settings`.

Assembly sequence:

1. Select the profile and copy its route map into the consumer's router.
2. Copy the matching start template when one exists; for marketing, compose the page from the listed marketing sections.
3. For each route, copy the referenced canonical patterns and their non-UI dependency closure.
4. Add the required loading, empty, error, forbidden and not-found states to the consumer's route boundaries.
5. Implement the profile's consumer-owned integrations. Do not present local preview state as persistence, authentication, payment or API integration.
6. Run the consumer's own checks and production build.

The profile catalogue is validated by `scripts/test-project-profiles.mjs`, which is part of `npm run build`.