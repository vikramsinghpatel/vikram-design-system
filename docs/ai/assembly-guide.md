# Component usage guide

This repository provides reusable UI components, design tokens and theme support. It does not provide application layouts, page templates, navigation shells, routes or product workflows.

## Add components to an application

1. Create and structure the consuming application's pages, routes and navigation.
2. Copy the required UI components and their non-UI dependencies from `src/components/ui/`.
3. Copy the token/theme foundation and global Tailwind setup.
4. Compose the application's own page structure using the copied components and consumer-owned layout code.
5. Add loading, empty, error, forbidden and not-found states where required.
6. Run the consuming application's lint, typecheck, tests and production build.

## Reuse a component

1. Find it in the component catalogue and read its usage guidance.
2. Copy its canonical implementation from `src/components/ui/`.
3. Copy only required non-UI local dependencies.
4. Keep examples focused on the selected component; do not import other design-system UI components into the example.
5. Use shared tokens and themes rather than hard-coded theme values.

## Tokens and themes

- Edit `tokens/tokens.json`; do not hand-edit generated `src/styles/tokens.css`.
- Run `npm run tokens:build` after token changes and `npm run tokens:check` to verify output.
- Check contrast and focus visibility across supported appearance and brand combinations.

## Validation

Run `npm run build`. It includes token validation, foundation tests, lint, TypeScript and the Vite production build. CI also runs browser interaction and axe checks. Automated checks do not prove full WCAG conformance or replace manual assistive-technology and visual verification.
