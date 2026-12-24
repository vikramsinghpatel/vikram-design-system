# Vikram Design System

A copy-paste-first design system and code reference for building multiple React products.

The portal is the source browser: preview a component or workflow, inspect its implementation, and copy the code and required dependencies into the target project. **Products do not install this repository as an npm package and do not import from it at runtime.**

## Principles

- Copy source code into each product; the product owns its copy.
- Keep components, patterns, templates and tokens portable and understandable.
- Make dependencies explicit so copied code does not rely on hidden repository paths.
- Prefer semantic tokens, accessible native HTML, responsive behaviour and reduced motion.
- Keep the documentation portal as a showcase and source-discovery tool, not a runtime dependency.

## Repository structure

- `src/components/ui/`: canonical component implementations.
- `src/patterns/modules/`: canonical workflow pattern implementations.
- `src/patterns/shared/`: reusable pattern-level building blocks.
- `src/pages/` and `src/components/`: documentation portal and previews.
- `tokens/tokens.json`: canonical machine-readable design tokens.
- `src/styles/tokens.css`: generated CSS custom properties.
- `src/pages/AuthenticationTemplates.tsx` and `src/components/MarketingPatterns.tsx`: template and marketing-section implementations.

## Copy into a product

1. Choose a component, pattern or template in the portal.
2. Copy its implementation into the product's own source tree.
3. Copy every required local helper/component and the relevant token/theme CSS.
4. Update only product-specific content, data, routing and business behaviour.
5. Run the product's typecheck, build and accessibility checks.

Do not import from this repository in a product. A copied pattern must not retain relative imports that point back to this repository. The portal's copy experience is being upgraded to provide complete source and dependency bundles; until that is available, inspect the listed source files and copy their dependencies together.

## Run the documentation portal

```bash
npm install
npm run dev
npm run build
npm run test:e2e
```

These commands run and validate this repository's documentation portal only. They are not setup steps for consuming products.

## Engineering references

- [Copy-paste architecture and portability rules](./docs/COPY-PASTE-ARCHITECTURE.md)
- [Technical architecture](./docs/TECHNICAL-ARCHITECTURE.md)
- [Component API contracts](./docs/COMPONENT-API-CONTRACTS.md)
- [Patterns and templates](./docs/PATTERNS-AND-TEMPLATES.md)
- [Accessibility standards](./docs/ACCESSIBILITY.md)

Do not claim WCAG conformance based on automated checks alone; manual assistive-technology and keyboard validation must be recorded separately.
