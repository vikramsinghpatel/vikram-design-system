# AI assembly guide

Use this repository as a copy-paste foundation. The consuming application owns its routes, data, business rules, APIs, authentication and persistence.

## Choose the starting point

| Need | Start with |
|---|---|
| Application navigation and shared chrome | `ApplicationShell` |
| Page heading, actions and content width | `PageLayout` |
| Reusable interaction or display | A component in `src/components/ui/` |
| Common page structure | A template in `src/pages/` |
| Project-family route outline | `src/config/projectProfiles.ts` |

Templates are industry-neutral starting structures. They must not assume packaging, machinery, pharma, energy, ecommerce or another specific business domain. Build niche-specific screens in the consuming project by composing components and adapting a suitable template.

## Assemble a project

1. Create the consuming React + TypeScript application and define its own routes.
2. Copy the required UI components and their non-UI dependencies.
3. Copy the token/theme foundation and global Tailwind setup.
4. Add the application shell and choose a common page template where useful.
5. Compose product-specific pages from components; keep business logic and data in the consumer application.
6. Add loading, empty, error, forbidden and not-found states where required.
7. Run the consumer application's lint, typecheck, tests and production build.

## Reuse a component

1. Find it in the component catalogue and read its usage guidance.
2. Copy its canonical implementation from `src/components/ui/`.
3. Copy only required non-UI local dependencies.
4. Keep examples focused on the selected component; do not import other design-system UI components into the example.
5. Use shared tokens and themes rather than hard-coded theme values.

## Reuse a template

1. Select a common template from `templateGroups` in `src/config/navigation.ts`.
2. Inspect its preview and implementation in `src/pages/`.
3. Copy the template and any required shell/layout source and non-UI dependencies.
4. Replace sample content with the consuming product's domain model and connect real routes, APIs and validation.
5. Do not treat preview interactions as persisted business operations.

## Tokens and themes

- Edit `tokens/tokens.json`; do not hand-edit generated `src/styles/tokens.css`.
- Run `npm run tokens:build` after token changes and `npm run tokens:check` to verify output.
- Check contrast and focus visibility across supported appearance and brand combinations.

## Project-family profiles

`src/config/projectProfiles.ts` provides route intent, starting templates, required system states and consumer-owned integrations for common project families. Profiles are planning references, not prebuilt applications. They contain no industry-specific UI implementation.

## Validation

Run `npm run build`. It includes token validation, foundation tests, lint, TypeScript and the Vite production build. CI also runs browser interaction and axe checks. Automated checks do not prove full WCAG conformance or replace manual assistive-technology and visual verification.
