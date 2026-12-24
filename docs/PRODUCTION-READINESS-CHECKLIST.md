# Production-Ready Design System Foundation Checklist

**Purpose:** Establish an independently consumable, scalable and maintainable shared design system that real product applications can use without copying, forking or rewriting its foundations.

**Repository:** `vikramsinghpatel/vikram-design-system`  
**Status:** Baseline checklist — all items begin unchecked.  
**Rule:** A feature shown in the documentation portal is not automatically considered production-ready. Mark an item complete only when its implementation, documentation and verification evidence exist.

---

## How we will use this checklist

1. Work on one phase at a time, in the order below.
2. Before implementation, inspect the current repository and map existing work to the checklist. Do not rebuild something that already satisfies the acceptance criteria.
3. For each item, record the implementation and the evidence used to verify it (tests, consumer example, screenshots, build output or documentation).
4. Do not mark an item complete based only on a design preview, a planned document or a passing portal build.
5. At the end of each phase, review every item in that phase and run its acceptance checks.
6. If verification finds a gap, keep the item open and create a focused follow-up task. Revisit the checklist after the fix.
7. After all phases, perform a full independent readiness audit. Repeat the relevant phase(s) until every release-blocking criterion passes.
8. Do not expand component, pattern or template counts unless a real product requirement exposes a genuine gap.

**Status convention**
- `[ ]` Not verified / not complete.
- `[x]` Implemented and verified with recorded evidence.
- A passing automated test does not replace required manual verification.

---

# Phase 0 — Baseline audit and system contract

**Outcome:** A verified picture of what exists, what is reusable, what is missing and what the design system promises to product teams.

- [x] Inventory foundations, tokens, themes, components, patterns, templates, documentation and tests.
- [x] Identify duplicated, overlapping, obsolete or portal-only implementations.
- [x] Confirm the distinction: components are building blocks; patterns solve reusable workflows; templates are complete page-level experiences.
- [x] Run a semantic purpose/overlap audit across every pattern and template. Record the sign-in template consolidation and near-boundary pattern decisions for their owning phases.
- [x] Define the proposed v1 consumer support target (React 19, TypeScript 5.8+, Tailwind CSS v4, evergreen browser target); compatibility remains unverified until package and cross-browser phases.
- [x] Define what belongs in the design system versus the consuming product (business rules, API calls, permissions, data persistence and domain validation stay in the product).
- [x] Define the intended v1 public support promise and explicitly gate its publication on package, component and consumer verification.
- [x] Record available baseline build, test and accessibility evidence; document bundle-size as not measured and without a budget.

**Phase exit criteria**
- [x] Current state and gaps are documented in [Phase 0 baseline audit](./PHASE-0-BASELINE-AUDIT.md).
- [x] Planned capabilities and unverified support targets are explicitly distinguished from implemented and verified capabilities.
- [x] Product/library boundaries and the proposed v1 consumer support target are documented.

# Phase 1 — Foundations, tokens and theming

**Outcome:** A single source of truth for visual decisions that can be consumed independently by multiple products.

## 1.1 Token architecture
- [x] Define token layers: primitive/core, semantic and (only where justified) component tokens.
- [x] Define consistent naming, namespaces, units and token conventions.
- [x] Cover colour, typography, spacing, sizing, radius, borders, elevation/shadows, opacity, motion, breakpoints and layering/z-index where applicable.
- [x] Remove or formally map duplicate/legacy token systems. Existing aliases map to the canonical `--vds-*` source; new code uses canonical tokens.
- [x] Ensure components use semantic tokens rather than hardcoded product colours or arbitrary values. Audit covered all 33 shared UI implementation files: no raw hex colours or arbitrary colour utilities remain; compact typography and spinner border values were migrated. Contextual dimensions remain where no shared semantic token exists.
- [x] Define token defaults and fallback behaviour.
- [x] Establish a machine-readable token source and a repeatable generation/export process. `tokens/tokens.json` generates `src/styles/tokens.css`; production build checks generated drift.
- [x] Document token intent and usage, not just token values.

## 1.2 Themes and brands
- [x] Separate brand identity from light/dark appearance.
- [x] Support product-level brand overrides without editing shared component source through typed `ThemeProvider themeTokens`.
- [x] Define semantic colour roles including foreground/on-colour, surfaces, borders, actions, feedback and focus.
- [x] Support light and dark modes with complete semantic mappings; generator enforces role parity.
- [x] Define system preference behaviour and persistence responsibility.
- [x] Ensure theme switching does not cause unacceptable flashes or hydration issues in supported consumers. Portal pre-paint bootstrap is implemented and tested; consumers must bootstrap before React mount. SSR is not in the current support target.
- [x] Ensure multiple product themes can coexist without global CSS leakage; nested light/dark and brand boundaries are tested.
- [x] Validate colour contrast for every supported theme and interactive state at the semantic-token level. Build checks body/secondary text, selected/hover surfaces, primary/secondary default/hover/pressed states, status on-colours and focus contrast across all built-in brands and appearances. Component-level contrast review remains in Phases 3 and 7.
- [x] Document how a new product adds a brand safely.

## 1.3 Foundations and guidance
- [x] Finalise typography scale, weights, line heights and text roles.
- [x] Finalise spacing and layout principles, responsive breakpoints and container guidance.
- [x] Define icon sizing, stroke/fill conventions and icon usage rules.
- [x] Define motion principles, reduced-motion behaviour and duration/easing tokens.
- [x] Define focus, selection, disabled, hover, pressed and validation visual conventions.
- [x] Document content, localisation, long-text and number/date formatting guidance.

**Phase exit criteria**
- [x] Tokens can be consumed without importing the documentation portal's global stylesheet.
- [x] A sample product can apply its own brand and appearance theme without modifying library source. Nested Acme theme preview and isolation test are included.
- [ ] Theme isolation, contrast and responsive foundations have automated and manual evidence. Automated CI evidence is green; manual visual review is still pending.
- [x] There is one documented source of truth for each design decision.

**Phase evidence:** [Phase 1 foundations audit](./PHASE-1-FOUNDATIONS-AUDIT.md). Code verification: CI run #469, 48 Playwright tests passed. Phase 1 remains open only for the manual visual review in the audit document.
# Phase 2 — Shared library and package distribution

**Outcome:** A real versioned library that a separate product can install and consume.

- [x] Establish a separate distributable package boundary and build from the documentation portal; keep shared component implementations single-sourced and exclude portal-only modules from the package entry graph.
- [x] Define stable public entry points and supported import paths (`@vikram-singh-patel/design-system` and `@vikram-singh-patel/design-system/styles.css`).
- [x] Build distributable JavaScript ES modules.
- [x] Generate and ship TypeScript declaration files.
- [x] Define React and other framework/runtime peer dependencies correctly (React 19 and React DOM 19 are peers; utility dependencies are package dependencies).
- [x] Define CSS delivery: compiled component utility styles, semantic tokens and theme styles; document that Tailwind Preflight is intentionally omitted.
- [x] Ensure consumers do not need portal routes, demo data or documentation-only dependencies.
- [x] Ensure package exports, ES-module tree-shaking and CSS side-effect declarations are defined.
- [x] Verify asset and icon handling in a consuming application. The package has no bundled font/image assets; icon React elements are consumer-provided. The package stylesheet and component output are tested in the consumer.
- [x] Define package naming, versioning, changelog and release process. The npm scope/name remains provisional until checked before first publication.
- [x] Define dependency update and security review process.
- [x] Add a clean-install test from the produced npm package archive (not only workspace/source aliases).
- [x] Document installation, setup, theme configuration and upgrade instructions.

**Phase exit criteria**
- [x] A separate application can install the built package archive and import public components.
- [x] A clean production build works without importing internal source paths.
- [x] Types, styles and themes resolve correctly in the consumer.
- [x] Package output contains no documentation portal-only code or accidental dependencies. The archive test asserts the required distribution files and rejects source, example, docs, test and script paths.

**Phase evidence:** [Phase 2 package distribution audit](./PHASE-2-PACKAGE-DISTRIBUTION.md), [package release policy](./PACKAGE-RELEASES.md), [dependency maintenance policy](./DEPENDENCY-MAINTENANCE.md). GitHub Actions run [#51563194637](https://github.com/vikramsinghpatel/vikram-design-system/actions/runs/51563194637) passed the complete workflow, including portal/library build, declaration generation, packed-artifact content checks, isolated consumer installation/build and the portal Playwright suite.

# Phase 3 — Production component APIs and behaviour

**Outcome:** Components are consistent, accessible, composable, typed and reliable in real application code.

**Phase 3 audit:** [Component API and behaviour audit](./PHASE-3-COMPONENT-API-AUDIT.md). Baseline inventory and gap analysis are complete; remediation and exit criteria remain open.

## 3.1 API and composition
- [ ] Define consistent prop naming and API conventions.
- [ ] Prefer composition and slots/children where they improve flexibility; avoid excessive boolean-prop combinations.
- [ ] Define controlled and uncontrolled behaviour where relevant.
- [ ] Define callback/event contracts and prevent components from owning product business logic.
- [ ] Support refs and native attributes appropriately.
- [ ] Define className/style extension and safe styling customisation.
- [ ] Ensure public exports and TypeScript types are intentional and documented.
- [ ] Avoid breaking changes without a versioning/migration policy.

## 3.2 State and interaction coverage
- [ ] Review default, hover, focus-visible, pressed, selected, disabled and loading states where applicable.
- [ ] Review validation, success, warning, error and read-only states where applicable.
- [ ] Review empty, skeleton/loading, no-results and failure states for data-oriented components.
- [ ] Review keyboard interactions and focus management for composite widgets.
- [ ] Review touch targets and mobile interaction behaviour.
- [ ] Review long labels, long content, overflow, RTL/localised text and zoom behaviour.
- [ ] Ensure forms work with browser autofill and standard form semantics.
- [ ] Ensure async operations expose progress and error feedback without assuming API behaviour.

## 3.3 Coverage review (evidence-led, not count-led)
- [ ] Audit action controls, links and menus.
- [ ] Audit text, numeric, date/time, selection and search inputs.
- [ ] Audit form composition, validation and field messaging.
- [ ] Audit navigation and application-shell primitives.
- [ ] Audit overlays, dialogs, drawers, popovers and tooltips.
- [ ] Audit data display, tables, lists, pagination and status/metric display.
- [ ] Audit feedback, alerts, toasts, empty states and loading indicators.
- [ ] Audit layout, containers, separators and responsive utilities.
- [ ] Add or improve components only where a concrete product use case is not adequately served by existing components.

## 3.4 Accessibility
- [ ] Use semantic HTML and correct accessible names, descriptions and relationships.
- [ ] Ensure keyboard access and visible focus for all interactive controls.
- [ ] Ensure dialogs and popovers manage focus, Escape and focus restoration correctly.
- [ ] Ensure composite widgets follow appropriate keyboard interaction patterns.
- [ ] Ensure status and async changes are announced appropriately.
- [ ] Respect reduced-motion preferences.
- [ ] Verify contrast, zoom/reflow and target size.
- [ ] Document accessibility limitations and required consumer responsibilities.

**Phase exit criteria**
- [ ] Every public component has a documented API, usage example and relevant states.
- [ ] Critical interaction components have component-level tests for keyboard, pointer and state behaviour.
- [ ] Accessibility checks and manual keyboard/screen-reader checks have recorded evidence.
- [ ] Components work in a consumer app, not only in the portal showcase.

# Phase 4 — Reusable patterns

**Outcome:** Patterns are independent, configurable workflow solutions built from shared components.

- [ ] Keep a documented purpose and non-goals for every pattern.
- [ ] Re-run semantic overlap audit before adding, retaining or renaming patterns.
- [ ] Refactor pattern implementations out of large portal-specific showcase files into independent modules.
- [ ] Make patterns consume data and configuration through typed props.
- [ ] Expose actions through callbacks/contracts; do not hardcode product APIs or business rules.
- [ ] Use shared components rather than recreating controls and styling inside patterns.
- [ ] Define empty, loading, error, success and permission-related states where relevant.
- [ ] Define responsive behaviour and accessibility/keyboard expectations.
- [ ] Document when to use, when not to use, configuration, data shape and interaction contract.
- [ ] Add focused tests for important workflows and state transitions.
- [ ] Verify patterns can be imported and composed in a consumer product without portal route context or demo-only dependencies.
- [ ] Add a pattern only when a real recurring problem is not already solved by an existing pattern.

**Phase exit criteria**
- [ ] Each retained pattern has a distinct purpose and no substantial overlap.
- [ ] Patterns are reusable modules, not only route-driven previews.
- [ ] At least representative operational patterns are configured with realistic consumer-owned data and callbacks.
- [ ] Pattern integration is verified in the consumer application.

# Phase 5 — Page templates

**Outcome:** A deliberately scoped set of complete, responsive page-level starting points.

- [ ] Keep templates secondary to foundations, components and patterns.
- [ ] Define each template as a complete page experience, including required shell, navigation, content regions and footer/supporting regions.
- [ ] Re-run semantic overlap audit against all patterns and other templates.
- [ ] Ensure templates are composed from shared components and patterns.
- [ ] Expose product data, navigation, actions and permissions through explicit configuration/props.
- [ ] Avoid hardcoded product branding, business rules, API calls and demo-only assumptions.
- [ ] Define responsive, loading, empty, error and access-denied states where relevant.
- [ ] Document intended product use, required configuration and extension points.
- [ ] Verify templates in a real consumer application.
- [ ] Add templates only when a complete page requirement is validated by an actual product.

**Phase exit criteria**
- [ ] Every retained template is genuinely page-level and distinct from patterns.
- [ ] Templates are configurable and do not lock products into a particular business model.
- [ ] No template is added merely to increase catalogue size.
- [ ] Current template coverage is explicitly judged sufficient for the validated product scope.

# Phase 6 — Consumer product integration proof

**Outcome:** The system is proven in at least one real product, with no source copying or library fork.

- [ ] Select one representative product application as the integration pilot.
- [ ] Install the design-system package using the documented consumer workflow.
- [ ] Configure product brand, theme and typography without modifying library internals.
- [ ] Build a representative end-to-end product flow using shared components and patterns.
- [ ] Confirm product-owned routing, API calls, permissions, validation and business logic remain outside the design system.
- [ ] Confirm consumer CSS and design-system CSS do not conflict.
- [ ] Confirm multiple themes/products do not leak styles or state into one another.
- [ ] Confirm package upgrades can be applied without manual source copying.
- [ ] Record missing capabilities discovered by the pilot and route them to the correct phase.
- [ ] Do not generalise from one demo page; validate representative forms, data views, navigation and overlays.

**Phase exit criteria**
- [ ] A separate product builds and runs using the package.
- [ ] A representative user workflow works end-to-end.
- [ ] Product-specific branding and configuration work without forking the library.
- [ ] Integration issues are resolved or explicitly documented as accepted limitations.

# Phase 7 — Automated quality, accessibility and release governance

**Outcome:** Changes can be safely developed, verified, released and upgraded.

## 7.1 Test strategy
- [ ] Unit tests cover utilities, token/theme logic and component behaviour.
- [ ] Component tests cover meaningful states and interactions.
- [ ] Accessibility tests cover representative components and important states, not just the portal landing page.
- [ ] Visual regression tests cover key components, themes and responsive breakpoints.
- [ ] Integration tests cover package consumption in the pilot product.
- [ ] End-to-end tests cover critical portal and consumer workflows.
- [ ] Cross-browser checks cover the declared support matrix.
- [ ] CI runs typecheck, lint, build, tests and package validation.
- [ ] Test failures are fixed at source; no weakening or deleting assertions merely to obtain a green pipeline.

## 7.2 Manual quality
- [ ] Keyboard-only review of critical components and workflows.
- [ ] Screen-reader review of forms, navigation, overlays and dynamic feedback.
- [ ] Responsive review at defined viewport sizes.
- [ ] Zoom/reflow and long-content review.
- [ ] Contrast review for every supported brand and appearance theme.
- [ ] Review motion and reduced-motion behaviour.

## 7.3 Governance and maintenance
- [ ] Define semantic versioning and release channels.
- [ ] Define breaking-change, deprecation and migration policy.
- [ ] Maintain changelog and release notes.
- [ ] Define ownership and contribution/review standards.
- [ ] Define design/API decision records for significant changes.
- [ ] Define component/pattern/template acceptance criteria.
- [ ] Define dependency, security and browser-support review cadence.
- [ ] Ensure examples and documentation match the released package version.

**Phase exit criteria**
- [ ] CI verifies the library artifact and consumer integration.
- [ ] Manual accessibility and responsive checks have recorded evidence.
- [ ] A release can be installed, upgraded and rolled back using documented procedures.
- [ ] Governance is sufficient to maintain the system without undocumented tribal knowledge.

# Final production-readiness gate

Do not declare the design system production-ready until all release-blocking checks below are verified.

- [ ] Foundations and tokens have a single source of truth and are independently consumable.
- [ ] Product branding and appearance themes are configurable and isolated.
- [ ] The shared library is built, typed, versioned and installable.
- [ ] Public component APIs are documented, stable and accessible.
- [ ] Components cover the validated product needs with consistent states and behaviours.
- [ ] Patterns are independently composable, configurable and semantically distinct.
- [ ] Templates are complete page experiences and only included where justified.
- [ ] At least one real product consumes the package successfully.
- [ ] Product business logic remains separate from the design system.
- [ ] Automated, manual accessibility, responsive and integration verification passes.
- [ ] Release, upgrade, deprecation and contribution processes are documented.
- [ ] No unresolved critical/high-severity defects or known integration blockers remain.
- [ ] All accepted limitations are documented with owners or follow-up decisions.

## Final review record

Complete this section only during a full readiness review.

- Review date:
- Commit / release candidate:
- Consumer product and version:
- Build and package verification:
- Automated test results:
- Accessibility verification:
- Responsive/browser verification:
- Integration verification:
- Open blockers:
- Accepted limitations:
- Reviewer decision: Not ready / Ready for controlled pilot / Production-ready

**Decision rule:** If the final gate fails, do not restart the entire project or expand the catalogue. Identify the failed criterion, return to its owning phase, implement the smallest correct fix, verify it, and repeat the relevant review. Re-run the full final gate after all blockers are resolved.
