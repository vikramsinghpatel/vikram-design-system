# Technical Architecture

## Repository model

One repository contains two related things:

1. The canonical source catalogue: tokens, components, patterns and templates.
2. The documentation portal: navigation, live previews, guidance and code inspection.

The portal consumes the canonical source directly. Product applications do not install or import this repository; they copy the selected source files into their own codebase.

See [Copy-Paste Architecture](./COPY-PASTE-ARCHITECTURE.md) for the product-consumption contract.

## Source boundaries

- `tokens/tokens.json`: canonical token data.
- `src/styles/tokens.css`: deterministic generated CSS variables.
- `src/components/ui/`: canonical UI component source, grouped by responsibility.
- `src/patterns/modules/`: workflow pattern source.
- `src/patterns/shared/`: reusable building blocks used by patterns.
- `src/pages/AuthenticationTemplates.tsx`: authentication page templates.
- `src/components/MarketingPatterns.tsx`: marketing section implementations.
- `src/pages/`, `src/layouts/`, `src/app/`: documentation portal.

Do not add a parallel distributable package implementation. When a shared implementation is needed, put it in the canonical source tree and have the portal preview it.

## Token architecture

Primitive tokens describe raw palette values and are used by theme definitions. Semantic tokens describe UI intent (background, surface, foreground, border, action, focus and feedback). Components consume semantic tokens, never primitive palette values.

Brand overrides change brand identity roles without changing component source. Appearance themes map semantic roles for light and dark modes independently of brand identity.

Run `npm run tokens:build` after editing `tokens/tokens.json`. The deterministic generator writes `src/styles/tokens.css`; `npm run tokens:check` verifies that generated CSS is current, and the production build fails on drift.

The generated stylesheet exposes the namespaced `--vds-*` contract. Legacy aliases remain only for compatibility with existing source; new code must use the semantic `--vds-*` contract.

## Theme contract

Brand identity and appearance are independent axes:

- `data-brand="<product-key>"` selects brand-level semantic overrides.
- `data-theme="light" | "dark"` selects the appearance mapping.
- Brand and appearance attributes are scoped to the same application boundary.
- The portal supports `default`, `ocean` and `forest` brand previews.
- A copied product can keep the theme variables it needs and own its theme switch/persistence behaviour.

## Styling contract

- Tailwind utilities are the default.
- CSS custom properties are the source for runtime theme values.
- Plain CSS is allowed for complex selectors, keyframes or browser-specific behaviour.
- No SCSS.
- Avoid arbitrary values when a semantic token exists.
- A product must copy the relevant token CSS and configure any custom Tailwind utilities locally.

## Component contract

- React + TypeScript.
- Named exports within the portal source.
- Typed props and native element prop extension where appropriate.
- Accessible native HTML first.
- Variants should be explicit and limited.
- Use the shared class composition utility where it reduces complexity.
- Keep components independent from documentation portal routing, sample data and business logic.
- For Next.js App Router, interactive copied components must be used below a Client Component boundary.

## Pattern and template contract

Patterns represent distinct product workflows; templates represent page-level structures. Each entry must state its purpose, boundary and copy dependencies. Perform semantic overlap review across patterns and templates, not merely duplicate ID/name checks.

## Documentation portal

The portal uses React Router with dedicated URLs. It previews the canonical component and pattern source. The portal is a development/documentation application only; none of its routing, preview or editor code should be copied into product applications unless explicitly required.

## Quality gates

- Token drift check.
- TypeScript typecheck.
- Production portal build.
- Playwright interaction and accessibility suite.
- Manual keyboard, focus, screen-reader, zoom/reflow and theme checks.
- Copy-isolation verification for each asset marked copy-ready.

Automated accessibility checks are evidence, not a WCAG conformance claim. Record manual validation separately.
