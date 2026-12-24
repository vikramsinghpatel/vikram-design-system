# Phase 2 — Shared library and package distribution audit

**Status:** Phase 2 implementation and automated acceptance checks complete. The package is not published to npm.

## Architecture

The repository now has two explicit build targets:

- The documentation portal remains the root Vite application.
- `packages/react/` defines the public React package, its package metadata, TypeScript declaration build and styles entry.
- `examples/consumer/` is a separate Vite application that imports only the package name and its public stylesheet subpath.

Shared component implementations remain single-sourced under `src/components/ui/`, with the theme provider under `src/providers/` and the class utility under `src/lib/`. The package entry point re-exports only those shared UI and theme APIs. This avoids a second copy of component implementations while excluding portal routes, demo data, page templates and documentation dependencies from the library entry graph.

## Public package contract

Package: `@vikram-singh-patel/design-system`  
Current package version: `0.1.0` (pre-release development; not published).

Supported public imports:

- `@vikram-singh-patel/design-system` — components, component types, `ThemeProvider`, `useTheme` and theme types.
- `@vikram-singh-patel/design-system/styles.css` — compiled component utilities and semantic design tokens.
- `@vikram-singh-patel/design-system/package.json` — package metadata.

Internal source paths are not exported. React and React DOM 19 are peer dependencies. `clsx` and `tailwind-merge` are runtime dependencies.

## Build output

The library build emits:

- `dist/index.js` — ES module bundle.
- `dist/style.css` — compiled component utility styles and canonical token CSS.
- `dist/types/**` — TypeScript declarations for the public entry point and its public type dependencies.

The stylesheet intentionally omits Tailwind Preflight. Consumers import it once and do not need Tailwind configured in their own build to use the shipped component styles.

## Consumer verification

Run:

```bash
npm install
npm run build
npm run test:consumer
```

The consumer verification script:

1. Builds the library and declaration files.
2. Packs `packages/react` into a local npm archive.
3. Installs the consumer's own React/Vite dependencies independently.
4. Installs the package archive into that consumer.
5. Runs TypeScript checking and a production Vite build.

The test is designed to catch missing files, broken package exports, missing declaration files, unresolved styles and accidental dependence on the root workspace.

## Scope and remaining release work

- The package is not published. npm name availability and registry publication are intentionally deferred until a controlled release after Phase 3 and Phase 6.
- SemVer rules, changelog expectations, release gates and rollback handling are documented in [the package release policy](./PACKAGE-RELEASES.md).
- Dependency review cadence and security handling are documented in [the dependency maintenance policy](./DEPENDENCY-MAINTENANCE.md).
- The package currently ships no icon fonts or image assets. Icons are consumer-provided React elements; product-owned font assets remain with the consuming application.
- Component API consistency, interaction/accessibility depth and broader consumer coverage belong to Phase 3 and later.
- SSR/hydration is not in the initial support promise.

## Evidence

GitHub Actions run [#51563194637](https://github.com/vikramsinghpatel/vikram-design-system/actions/runs/51563194637) passed the full CI workflow: token drift check, portal build, distributable library build, TypeScript declaration generation, npm archive content assertions, clean installation of the packed archive into the separate consumer, consumer TypeScript/production build, and the portal Playwright suite. The package build emitted an 82.25 kB ES module bundle (17.59 kB gzip) and a 57.81 kB stylesheet (11.35 kB gzip).

The archive test verifies that public JavaScript, CSS, declarations, README and package metadata are present, and rejects source, examples, docs, tests and scripts from the published file set. The passing run also verifies the isolated consumer workflow with package-lock generation disabled.

The package remains unpublished until the component API and real-product integration release gates are satisfied.
