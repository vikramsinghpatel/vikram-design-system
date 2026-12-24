# Package versioning and release policy

## Current state

- Package: `@vikram-singh-patel/design-system`
- Current development version: `0.1.0`
- Registry status: not published.
- The package name is provisional until its availability is checked against the npm registry immediately before the first publish.

## Versioning

Use Semantic Versioning:

- **Patch**: backwards-compatible fixes, accessibility corrections and non-breaking token/style corrections.
- **Minor**: backwards-compatible public components, props, exports, tokens or capabilities.
- **Major**: removed/renamed exports, incompatible prop or behaviour changes, changed theme contracts, or dropped supported runtime versions.

Before a breaking change, provide a migration note and a deprecation path where practical. Never silently repurpose an existing public export.

## Release checklist

1. Confirm Phase 2 package archive and isolated consumer verification pass.
2. Confirm public API and accessibility gates for the release scope pass.
3. Update `packages/react/package.json` version and `packages/react/CHANGELOG.md`.
4. Run `npm run build`, `npm run test:consumer` and `npm run test:e2e`.
5. Inspect `npm pack --dry-run ./packages/react` and confirm only intended package files are included.
6. Verify package-name availability, npm account/scope access and registry configuration.
7. Publish with `npm publish --access public` only from an approved release commit.
8. Verify installation from the registry in a clean consumer project and create a Git tag/release note.

Do not publish the initial package merely because the package build works. The production-readiness checklist in [PRODUCTION-READINESS.md](./PRODUCTION-READINESS.md) remains the release gate. The packed-package consumer fixture is automated; a clean external consumer and manual accessibility sign-off remain explicit checks.

## Rollback and incident handling

- Do not overwrite or republish an existing version.
- For a defective release, publish a corrected patch version.
- Use npm deprecation messaging to warn consumers when a version should no longer be used.
- Document the affected versions, impact, workaround and fixed version in the changelog/release notes.
- Keep the previous known-good package version installable for consumer rollback.
