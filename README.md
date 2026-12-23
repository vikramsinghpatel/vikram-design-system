# Vikram Design System

A code-first, multi-product design system and documentation portal.

## Principles

- One shared component foundation, independently branded products.
- Tailwind CSS v4 first; plain CSS only when necessary. No SCSS.
- Semantic design tokens backed by CSS custom properties.
- Light, dark, and system appearance modes.
- Accessible, responsive, documented production components.
- The portal documents and consumes the same components shipped to products.

## Workspace

The repository starts as a single Vite application while the component and token APIs are established. Shared packages will be extracted into a workspace when their boundaries are proven by real product integration.

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Current status

Phase 1 — portal foundation: in progress.
