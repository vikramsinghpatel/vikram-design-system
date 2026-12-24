# Vikram Design System

A code-first, multi-product design system with a documentation portal and a distributable React component package.

## Principles

- One shared component foundation, independently branded products.
- Tailwind CSS v4 first; plain CSS only when necessary. No SCSS.
- Semantic design tokens backed by CSS custom properties.
- Light, dark, and system appearance modes.
- Accessible, responsive, documented production components.
- The portal and external products consume the same component implementations.

## Repository structure

- `src/`: documentation portal and shared component implementations.
- `packages/react/`: public React package entry point, package metadata and compiled output.
- `tokens/`: canonical machine-readable token source.
- `examples/consumer/`: independent application used to verify the built package artifact.

The package entry point exposes public components, theme APIs and the stylesheet. Portal routes, demos and documentation dependencies are not part of the package entry graph.

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
npm run test:e2e
npm run test:consumer
```

`npm run build` checks token drift, builds the distributable library (including declaration files), and builds the documentation portal.

`npm run test:consumer` builds the package, installs it into a separate Vite application from the local package directory, and runs that application's TypeScript and production build checks.

## Package usage

See [the React package README](./packages/react/README.md) for installation, stylesheet setup, component imports and theme configuration.

## Portal architecture

The portal uses React Router for dedicated documentation URLs. Component implementations are grouped by category under `src/components/ui/` and exposed through a single public library entry point at `packages/react/src/index.ts`.

## Current status

The shared React package, public component contracts, distinct workflow patterns/templates, token generation and independent packed-package consumer verification are implemented across the current milestone branches. Figma integration is intentionally deferred.

The project is in production-readiness validation. Before the first public release, verify package exports and archive contents, run the complete browser/accessibility regression suite, complete manual keyboard and screen-reader checks, and validate installation from a clean external consumer. Automated axe checks and successful builds do not constitute WCAG certification. See [the production-readiness checklist](./docs/PRODUCTION-READINESS.md) and [package release policy](./docs/PACKAGE-RELEASES.md). The package remains unpublished until these gates are explicitly signed off.
