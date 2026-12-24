# Copy-Paste Architecture

## Product decision

Vikram Design System is a **source-code catalogue**, not a runtime dependency. A product copies the required implementation into its own repository and owns that code independently.

There is no npm package installation, package import, remote runtime dependency or central update mechanism in the product-consumption model.

## Source of truth

| Asset | Canonical source |
|---|---|
| Components | `src/components/ui/` |
| Pattern demos and implementations | `src/patterns/modules/` |
| Shared pattern building blocks | `src/patterns/shared/` |
| Authentication templates | `src/pages/AuthenticationTemplates.tsx` |
| Marketing sections | `src/components/MarketingPatterns.tsx` |
| Token definitions | `tokens/tokens.json` |
| Generated theme CSS | `src/styles/tokens.css` |

The documentation portal imports these sources to render previews. Do not create a second implementation solely for a product package.

## Copy contract

A copied asset must include everything needed to compile and run it in the destination project:

1. The selected component, pattern or template source.
2. All internal component, hook, utility and type dependencies.
3. Required token CSS and any theme configuration.
4. Required third-party dependency names, with no hidden repository aliases.
5. A minimal usage example and the required props/data contract.

A copied asset must never retain a relative import pointing outside the destination product's source tree or an alias that only exists in this repository.

## Component rules

- Keep each component implementation focused and independently reusable.
- Prefer native HTML and browser behaviour before adding abstractions.
- Use explicit TypeScript props and document callbacks, controlled/uncontrolled state and native attributes.
- Use semantic CSS variables for theme-dependent values.
- Keep product data, API calls, routing, persistence and domain validation outside generic UI components.
- Mark interactive components with `'use client'` when copying them into a Next.js App Router Client Component boundary.

## Pattern rules

Patterns are complete UI workflows, not merely compositions that assume hidden repository context.

- Declare the purpose and explicit non-goals of every pattern.
- Declare every required component, helper, hook, utility and token dependency.
- Keep API calls, authentication, persistence and domain rules consumer-owned.
- Do not duplicate a component implementation inside a pattern when a distinct shared component can be copied alongside it.
- Audit semantic overlap between every pair of patterns and templates before adding or retaining entries.

## Tokens and styling

- `tokens/tokens.json` is canonical; `src/styles/tokens.css` is generated.
- Copy the required CSS variables/theme definitions into the product's own stylesheet.
- Components use semantic `--vds-*` roles rather than hard-coded palette values.
- Tailwind utility classes may be copied as source, but their custom semantic colour utilities must resolve to the copied CSS variables in the target project's Tailwind configuration.
- Do not require the destination application to install this repository or configure an alias to it.

## Documentation portal responsibilities

The portal must make the following information available for every copyable asset:

- Live preview and responsive states.
- Full implementation source, not only the usage snippet.
- Required files and dependency graph.
- Required tokens/styles and external dependencies.
- Usage example and API notes.
- Copy action for the selected source or complete dependency bundle.

The current playground's code-copy action copies its editable usage example only. It must not be presented as a complete component or pattern export. Full-source and dependency-bundle copying is the next implementation milestone.

## Product ownership and updates

Once copied, source code belongs to the destination product. Updates in this repository do not silently change product code. When the design system improves, the developer deliberately reviews and copies the relevant changes into each product.

## Quality gates

Before an asset is marked copy-ready:

- It compiles in isolation in a clean React + TypeScript project.
- Its dependencies are explicit and can be copied with it.
- It does not import from this repository's package or portal internals.
- It supports keyboard interaction, visible focus, reduced motion and responsive layouts where applicable.
- It documents any Next.js Client Component requirement.
- Its tokens and theme styles are included in the copy instructions.
