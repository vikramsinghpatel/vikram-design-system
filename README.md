# Vikram Design System

A private, copy-paste-first React foundation for building complete product frontends with a consistent design system and AI-assisted implementation.

## Start here

- Read [AI assistant instructions](AGENTS.md) before changing or assembling the system.
- Follow the [AI assembly guide](docs/ai/assembly-guide.md) to build a consuming application.
- Review the [frontend foundation audit](docs/architecture/frontend-foundation-audit.md) for capability gaps and completion criteria.

## What lives here

- src/components/ui/ — reusable UI components and application layout primitives.
- src/patterns/catalog.ts — canonical pattern IDs, purpose, grouping and boundaries.
- src/patterns/modules/ — product workflow pattern implementations.
- src/components/MarketingPatterns.tsx — composable marketing page sections.
- src/patterns/registry.tsx — pattern preview registration.
- src/pages/ — page templates and the documentation portal.
- src/lib/sourceCatalog.ts — source lookup and selected-source extraction.
- src/config/navigation.ts — component and template catalogue navigation.
- tokens/tokens.json — canonical design token source.
- src/styles/tokens.css — generated theme CSS; do not edit by hand.
- docs/ — architecture, AI assembly and verification guidance.

## Use in a project

Copy the selected implementation, required non-UI local dependencies, and the relevant token/theme foundation into the target project's own source tree. The target project owns the copied code.

**This repository is not a published npm library.** Consuming projects do not install it, import it as a package, or connect to it at runtime. Design-system UI imports are intentionally omitted from selected source examples because the consuming project copies the UI library as a whole.

Previews and workflow examples may use local sample data. Connect real routes, APIs, authentication, authorization, persistence and business rules in the consuming application.

## Run the catalogue portal

```bash
npm ci
npm run dev
```

## Validate changes

```bash
npm run tokens:check
npm run test:foundation
npm run test:browser
npm run lint
npm run typecheck
npm run build
```

The production build runs token validation, foundation source-contract tests, lint, typecheck and the Vite build. CI additionally runs Chromium browser interactions and axe-core checks. For local browser tests, install the pinned test tooling using the instructions in docs/testing/foundation-interaction-test-plan.md. Automated checks do not replace manual assistive-technology, zoom/reflow or cross-browser verification.
