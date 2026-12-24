# Dependency maintenance and security review

## Ownership boundaries

The published React package has two runtime dependencies:

- `clsx`
- `tailwind-merge`

React and React DOM are peer dependencies. Portal-only dependencies such as React Router and the live-code playground are not package runtime dependencies.

## Review cadence

- Review direct runtime and peer dependencies monthly.
- Review critical/high security advisories as soon as they are reported.
- Review React peer ranges before adding support for a new React major.
- Check license, maintenance activity, release history and transitive dependency impact before adding a dependency.
- Prefer platform APIs and existing dependencies over adding small one-off packages.

## Update procedure

1. Update one dependency group at a time.
2. Run `npm install` and commit the resulting lockfile changes.
3. Run `npm run build`, `npm run test:consumer` and `npm run test:e2e`.
4. Review `npm audit` output and distinguish production impact from development-tool advisories.
5. Record material upgrades or accepted security exceptions in the changelog/release notes.

Do not suppress an advisory or force a version override without recording the affected dependency, reason, owner and follow-up date.
