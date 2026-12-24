# Vikram Design System

A code-first, multi-product design system with a documentation portal and a distributable React component package.

## Principles

- One shared component foundation, independently branded products.
- Semantic design tokens backed by CSS custom properties.
- Light, dark and system appearance modes.
- Accessible, responsive, documented components and reusable workflows.
- The portal and external products consume the same component implementations.

## Repository structure

- `src/`: documentation portal and component/pattern showcases.
- `packages/react/`: public React package and its entry points.
- `tokens/`: canonical machine-readable design token source.
- `examples/consumer/`: packed-package consumer verification.

## Development

```bash
npm install
npm run dev
npm run build
npm run test:consumer
npm run test:e2e
```

`npm run build` checks token drift, builds the distributable library and declaration files, and builds the portal.

`npm run test:consumer` verifies the built package in a separate Vite application.

## Package usage

See [the React package README](./packages/react/README.md) for installation, imports, styles and theme setup.

## Engineering references

- [Technical architecture](./docs/TECHNICAL-ARCHITECTURE.md)
- [Component API contracts](./docs/COMPONENT-API-CONTRACTS.md)
- [Patterns and templates](./docs/PATTERNS-AND-TEMPLATES.md)
- [Accessibility standards](./docs/ACCESSIBILITY.md)
- [Package release policy](./docs/PACKAGE-RELEASES.md)

The package is still pre-1.0. Do not claim WCAG conformance based on automated checks alone; manual assistive-technology and keyboard validation must be recorded separately.
