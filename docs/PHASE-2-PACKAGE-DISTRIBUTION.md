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

- The package is not published; npm name availability and registry publication are intentionally deferred until a controlled release after Phase 3 and Phase 6.
- Semver, changelog, release permissions and rollback procedures still need to be finalised before a public release.
- Asset/icon font ownership must be documented and verified where a component actually requires an external font or asset.
- Component API consistency, interaction/accessibility depth and broader consumer coverage belong to Phase 3 and later.
- SSR/hydration is not in the initial support promise.

## Evidence

Initial package CI run: [#51562593677](https://github.com/vikramsinghpatel/vikram-design-system/actions/runs/51562593677) — portal build, library build, declaration generation, isolated consumer build and portal Playwright suite passed. This run used the first local-package consumer check; the newer tarball-only check is the final Phase 2 package-artifact gate.

Final verification run and release-readiness checklist status will be recorded after the tarball consumer CI completes.
