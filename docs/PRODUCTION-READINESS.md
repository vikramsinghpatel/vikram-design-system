# Production readiness

This checklist is the release gate for the first public package release. It separates automated evidence from manual verification; passing CI does not imply WCAG certification.

## 1. Source and package integrity

- [ ] Canonical token source is `tokens/tokens.json`; generated CSS passes `npm run tokens:check`.
- [ ] Public React values and types are exported from the package root and documented.
- [ ] Package metadata, peer dependencies, Node support and ESM-only contract match the implementation.
- [ ] `npm pack --dry-run ./packages/react` contains only intended distributable files.
- [ ] Packed archive contains the package entry, declarations, stylesheet, README and changelog.
- [ ] Portal routes, tests, examples, source files and internal documentation are absent from the published archive.
- [ ] Root and package documentation describe the same supported package contract.

## 2. Automated validation

Run once after implementation is frozen:

```bash
npm install --no-audit --no-fund
npm run build
npm run test:consumer
npm run test:e2e
```

- [ ] CI runs on pull requests regardless of their target branch, and on pushes to `main`.
- [ ] Library and documentation portal production builds pass.
- [ ] Independent consumer installs the packed archive, imports public components and types, loads the package stylesheet, typechecks and builds.
- [ ] Full Playwright browser suite passes.
- [ ] Axe checks report no unresolved serious or critical violations in covered routes/states; documented exceptions have owners and rationale.
- [ ] No test-only or temporary files are included in the package.

## 3. Manual accessibility verification

**Status for Milestone D: OWNER-APPROVED WAIVER (2026-12-24).** The product owner has explicitly accepted deferring hands-on keyboard, screen-reader, visual contrast/focus, reduced-motion and zoom/reflow verification for this milestone. These checks were not performed and must not be represented as verified. This waiver permits the milestone to proceed; it is not evidence of accessibility conformance or WCAG 2.2 AA certification. Reopen these checks before making an accessibility-conformance claim or when a release specifically requires verified assistive-technology support.

The following checks are waived for this milestone, not marked as passed:

- [ ] WAIVED — Keyboard-only navigation: logical tab order, visible focus, no keyboard traps, operable controls and expected Escape behaviour.
- [ ] WAIVED — Screen-reader review of representative form fields, validation, status messages, menus, tabs and overlays.
- [ ] WAIVED — Dialog/drawer focus entry, containment, close behaviour and focus restoration.
- [ ] WAIVED — Labels, descriptions, required/invalid state and error association on form controls.
- [ ] WAIVED — Component states: default, hover, focus, active, disabled, loading, empty, error and selected, where applicable.
- [ ] WAIVED — Light/dark themes and each supported brand checked for text and non-text contrast.
- [ ] WAIVED — Reduced-motion preference checked for animated components.
- [ ] WAIVED — Zoom/reflow and narrow viewport behaviour checked for representative components and patterns.

## 4. Consumer and release verification

- [ ] WAIVED — A separate clean application outside this repository was not manually created/verified for Milestone D. The in-repository packed-package consumer fixture remains the available automated integration evidence; do not describe it as an independent external application.
- [ ] Confirm supported React/React DOM peer dependency behaviour and stylesheet loading.
- [ ] Confirm package name availability and npm scope/account permissions immediately before publishing.
- [ ] Update package version and `packages/react/CHANGELOG.md` for the approved release.
- [ ] Follow [the package release policy](./PACKAGE-RELEASES.md); publish only from an approved release commit.
- [ ] After publication, install the registry version in a clean project and verify exports/styles.
- [ ] Tag the release and retain the previous known-good version for rollback.

## 5. Explicitly deferred

- Milestone D owner-approved exception (2026-12-24): manual accessibility verification and the separate clean external-consumer exercise are waived as milestone blockers. This is an accepted verification gap, not a pass. Automated checks remain required, and no WCAG conformance claim is authorized by this waiver.

- Figma variables, component library publication and Code Connect mappings are deferred by decision and are not a gate for this code-package release.
- SSR/hydration is not included in the initial support promise.
- Manual accessibility sign-off must be recorded separately; this checklist does not itself certify WCAG 2.2 AA conformance.

## Sign-off

Record the release commit, package version, CI run URL, reviewer and date before changing the package status from unreleased. Carry forward the Milestone D owner-approved manual-verification waiver as an explicit known limitation; do not enter fabricated manual test results.
