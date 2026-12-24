# Phase 0 — Baseline audit and system contract

**Audit date:** 24 December 2026  
**Audited branch:** `main`  
**Audited commit:** `dca480e301d2f39ff6c15e3ee475bf7ad2698f91`  
**Scope:** Repository inventory, reuse boundaries, semantic overlap, consumer support target, baseline quality evidence.  
**Audit result:** Phase 0 inventory and contract are documented. The design system is **not production-ready**; the findings below are inputs to later phases, not claims that those gaps have been fixed.

## 1. Repository baseline

The repository is currently a single Vite documentation portal, not a separately buildable or publishable design-system package.

| Area | Verified current state |
|---|---|
| Repository | One Vite + React application |
| Source tree | 84 tracked files at the audited commit |
| Component implementation | 33 TSX files under `src/components/ui/`; this is a file count, not a unique component count |
| Component exports | Category barrels and a root `src/components/ui/index.ts` export surface |
| Pattern registry | 42 registered patterns |
| Pattern implementation | Three large route-aware showcase modules: `PatternsShowcase.tsx`, `AdditionalPatterns.tsx`, `MarketingPatterns.tsx` |
| Template registry | 9 registered authentication entries |
| Template implementation | One shared `AuthScreen` implementation selected by mode |
| Foundations and themes | Global CSS token definitions in `src/index.css`; light/dark/system appearance and default/Ocean/Forest brand previews |
| Documentation | README, master blueprint, technical architecture, accessibility, automated QA, coverage roadmap, pattern/template classification and production checklist |
| Automated tests | Playwright E2E suite; axe-core scan of the initial portal view |
| CI | GitHub Actions on push and pull request to `main`; Node 22; typecheck/build and Chromium Playwright suite |

### Component catalogue interpretation

The 33 implementation files include category implementations, legacy flat compatibility re-exports and files that export multiple controls. Therefore, they must not be advertised as “33 components”. The actual public component inventory and API audit belongs in Phase 3. Existing category exports are a useful starting point, but they are not yet a package export contract.

## 2. Pattern and template purpose audit

### Patterns

The 42 registered pattern entries were reviewed by their declared purpose, grouping and current implementation context. No exact duplicate IDs or direct one-to-one duplicate labels were identified. The current set covers different recurring workflows: record discovery and management, collaboration, account/team administration, operations, marketing sections, commerce discovery, support discovery and commercial account experiences.

The following boundaries must remain explicit during Phase 4:

| Related entries | Distinct purpose to preserve | Audit note |
|---|---|---|
| Searchable directory / Data table with toolbar | Finding/browsing records / operating on structured rows with table actions | Adjacent listing patterns; do not let both become generic CRUD table examples |
| Searchable directory / User management | Generic entity discovery / managing user lifecycle and access | User management must retain lifecycle-specific actions and states |
| List–detail / Profile summary | Master-detail navigation / concise identity and attribute summary | Profile summary must not become another full detail page |
| Settings layout / Preference controls | Settings information architecture / changing individual preferences | Keep layout/navigation separate from control-level behaviour |
| Notification center / Activity feed / Audit log | Actionable notification inbox / chronological product updates / traceable record of system or user events | Preserve distinct user intent and data semantics |
| Support inbox / Help center | Support-agent case handling / customer self-service knowledge discovery | Different audiences and workflows |
| Help center / FAQ section | Searchable, topic-based knowledge discovery / curated compact Q&A section embedded in a page | Near-boundary: do not expand both into the same generic FAQ directory |
| Integration connections / Webhook delivery log | Connecting/configuring providers / inspecting delivery attempts and outcomes | Separate setup lifecycle from operational observability |
| Billing & invoices / Usage & limits | Invoice and billing record management / consumption and entitlement awareness | Related commercial domain, different user questions |
| Invite team members / Invite acceptance template | Sending/managing invitations / accepting an invitation | Different actor and step; do not merge by name alone |
| Product catalogue / Searchable directory | Commerce product discovery with category/product/cart semantics / generic record discovery | Product catalogue must retain commerce-specific behaviour |

**Pattern audit outcome:** No pattern was removed in Phase 0. The purpose distinctions above are the retention criteria. The current source architecture is still portal-coupled and is a Phase 4 blocker: all three showcase modules read route state through React Router, while `PatternsPage` renders the showcase modules together. The implementations contain local sample data and demo-only state/actions. They are not yet independently importable, typed, consumer-configurable pattern modules.

### Templates

All 9 template IDs are registered in the Authentication group. They are intended to represent distinct authentication tasks: email sign-in, phone sign-in, registration, phone OTP verification, password-recovery request, password reset, email verification, MFA challenge and invitation acceptance.

Two issues were identified:

1. **Email sign-in and mobile sign-in share the same high-level purpose.** They should be treated as sign-in variants of one configurable sign-in template unless a real product requirement demonstrates materially different page structure or workflow. Keeping them as separate templates would risk catalogue duplication.
2. **The current implementation is not yet a proven page-level template system.** All entries select modes of one shared `AuthScreen` component. Its preview is an authentication panel/card, not a separately packaged, fully configurable page shell. Page-level composition, branding, navigation/support regions, responsive behaviour and consumer-owned configuration still need validation in Phase 5.

OTP verification and MFA challenge remain distinct only while their security context and recovery paths remain different (phone/channel ownership verification versus second-factor authentication). Password-reset request and password reset are separate steps in a recovery journey, not duplicate pages. Invite acceptance is distinct from registration because it represents joining an existing workspace or invitation context.

**Template audit outcome:** No template source was changed in Phase 0. Phase 5 must consolidate the two sign-in entries or document evidence for retaining them, and must validate whether each retained entry qualifies as a complete page-level experience.

## 3. Design-system versus product boundary

The following boundary is adopted for this project:

**Design system owns**
- Visual foundations, semantic tokens, themes and brand configuration contracts.
- Reusable accessible components and their interaction/state behaviour.
- Domain-neutral patterns and page-level templates.
- Public TypeScript APIs, composition contracts, usage documentation and accessibility guidance.
- Package build, styling delivery, versioning, migration and release quality.

**Consuming product owns**
- Business rules, domain models and domain-specific validation.
- API clients, network requests, server actions and persistence.
- Authentication/authorization decisions, permissions and entitlement enforcement.
- Routing, application state, analytics, payment processing and operational integrations.
- Product-specific copy, data, workflows and final composition of shared UI.

A component or pattern may expose typed props, callbacks and state contracts. It must not assume that a demo interaction is a real transaction or own the consuming product's business decision.

## 4. Initial consumer support target

The repository currently demonstrates React 19, TypeScript, Vite and Tailwind CSS v4. It does not yet publish a consumer compatibility matrix. The following is the **proposed v1 target**, not a claim that every target has already been tested:

| Concern | Initial target | Evidence / limitation |
|---|---|---|
| UI framework | React 19.x | Current application dependency; React 18 compatibility is not promised |
| Language | TypeScript 5.8+ | Current compiler baseline; declaration compatibility still needs package verification |
| Styling | Tailwind CSS v4 utilities plus semantic CSS custom properties | Current implementation depends on generated Tailwind utilities; Phase 2 must settle whether consumers compile utilities or receive prebuilt CSS |
| Tooling/runtime for repository CI | Node.js 22 | Current CI runner; this is not a browser runtime requirement |
| Browser target | Current and previous stable major of Chrome, Edge, Firefox and Safari | Intended target only; current automated browser coverage is Chromium |
| Accessibility target | WCAG 2.2 AA as the design/implementation target | Not certified; automated and manual evidence is incomplete |
| Responsive target | 320 CSS px minimum layout width, with tested key breakpoints | Current E2E checks 360, 390, 768, 1280 and 1440 CSS px; 320 px and zoom/reflow need explicit validation |

Do not claim support for React 18, older browsers, SSR frameworks or Tailwind versions other than v4 until the package and consumer integration phases test them. Revisit this matrix if the pilot product requires a different supported environment.

## 5. Public support promise

The intended v1 promise is:

- A documented, typed React component API with stable public imports.
- Semantic-token-based theming with independently configurable product branding and light/dark/system appearance.
- Responsive components and patterns with keyboard and assistive-technology behaviour documented and tested to the agreed WCAG 2.2 AA target.
- Product-neutral UI contracts; consuming applications retain ownership of data, APIs, routing, permissions and business logic.
- Versioned releases with compatibility notes and migration guidance.

This promise becomes public only after package distribution, component-level verification and a real consumer integration pass. Until then, the portal is a development/showcase environment and the source implementation is not a supported external dependency.

## 6. Baseline quality evidence

### Automated evidence

- Audited commit: `dca480e301d2f39ff6c15e3ee475bf7ad2698f91`.
- GitHub Actions push run `51554423807` completed with **success**.
- Verified job steps include dependency installation, `npm run build` (which runs TypeScript build/typecheck and Vite production build), Playwright browser installation and `npm run test:e2e`.
- The user previously confirmed **44/44 Playwright tests passed** after the escaped-newline regression fix. The current CI run on the audited commit also passed the browser/accessibility smoke-test step.
- The CI workflow runs Chromium only.
- The axe scan is explicitly limited to the initial portal view. It is not a route-wide or component-state accessibility audit.

### Manual and missing evidence

| Check | Baseline status |
|---|---|
| Build and typecheck | Passed in audited CI run |
| Playwright E2E | Passed in audited CI run; user-confirmed 44/44 on the immediately preceding code state |
| Initial-view axe smoke test | Passed as part of CI; limited scope |
| Full route/state accessibility | Not established |
| Manual keyboard and screen-reader validation | No current evidence record in repository |
| Cross-browser validation | Not established; Chromium only in CI |
| 320 px, 200% zoom and reflow | Not established |
| Theme contrast across every brand/state | Not established |
| Bundle size / package artifact size | Not measured; no budget or CI gate |
| Independent package build/install | Not implemented |
| Consumer application integration | Not implemented |

The latest successful CI run is a baseline signal, not proof of production readiness. No bundle-size result is available and none is inferred.

## 7. Duplicated, obsolete and portal-only implementation findings

- The root package is marked `private: true`; there is no package build, package exports map, declaration output configuration, peer-dependency contract or release pipeline.
- `src/index.css` combines portal-global styling, token values, Tailwind theme mapping and brand overrides. There are overlapping radius naming conventions (for example, `--radius-control`/ `--radius-card` and `--ds-radius-*`) that need a single governed token model in Phase 1.
- Brand overrides are currently hard-coded for `default`, `ocean` and `forest`; this is a preview mechanism, not a product brand registration/configuration API.
- Theme persistence uses browser local storage and applies theme state after React mounts. SSR/initial-paint behaviour and multiple independent theme boundaries are not validated.
- Legacy flat component files coexist with category implementations. Some appear to be compatibility re-exports; Phase 3 must verify and document them rather than blindly delete them.
- Pattern previews are concentrated in large route-aware files and rely on portal routing. They include demo data, local state and explicit preview-only actions.
- Authentication template previews share a single mode-driven component and contain fixed sample identity/content. This is acceptable for a clearly labelled demo but not yet a configurable consumer template API.
- No independent package or consumer example exists.

## 8. Phase routing

| Finding | Owning phase |
|---|---|
| Token layers, naming collisions, theme scope, brand configuration and independent token consumption | Phase 1 |
| Portal/library boundary, package build, exports, types, CSS delivery, peer dependencies and release | Phase 2 |
| Public component inventory, API consistency, legacy exports, states, accessibility and component tests | Phase 3 |
| Extract patterns from route-aware showcases; typed data/callback contracts; states; semantic retention rules | Phase 4 |
| Consolidate sign-in variants where appropriate; make retained templates genuinely page-level and configurable | Phase 5 |
| Prove install/build/use in a separate real product | Phase 6 |
| Expand accessibility, visual, cross-browser, package, integration and release-governance gates | Phase 7 |

## 9. Phase 0 exit decision

**Phase 0 audit: complete as a baseline and contract definition.** The repository inventory, classification boundaries, overlap risks, consumer target, product/library boundary and quality evidence are recorded.

**Not complete:** the design system itself is not production-ready. Known implementation gaps remain intentionally assigned to their owning phases. In particular, sign-in template consolidation, actual package distribution, token architecture, independently reusable patterns and consumer integration remain open.

The checklist must not be interpreted as a release approval. Phase 1 may begin from this recorded baseline without redoing the inventory, but must re-check any files changed since the audited commit.
