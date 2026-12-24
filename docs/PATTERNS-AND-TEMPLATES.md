# Pattern and template classification

## Purpose and boundaries

The design system separates four reusable levels. A component is a single UI building block. A pattern solves a recurring product workflow. A marketing section is a content block used inside a marketing page, not a product workflow pattern. A template is a complete page-level experience with its own page shell and configuration contract.

Patterns and templates are audited by user purpose and outcome—not by route names or component count. Each retained entry must have one distinct primary job. If two entries solve substantially the same problem, consolidate them or narrow one to a clearly different responsibility.

## Pattern classification

| Pattern | Distinct purpose | Explicit boundary |
|---|---|---|
| Dashboard overview | Summarise operational health and next actions | Not a generic analytics report builder |
| Searchable directory | Find and filter records in a collection | Does not administer member access |
| Data table with toolbar | Inspect, sort, filter and paginate tabular records | Bulk selection/actions are a separate extension |
| List–detail | Keep a selected record's context beside a navigable collection | Not a generic directory without a detail pane |
| Bulk actions | Apply one guarded operation to a selected record set | Does not own table search/sort/pagination |
| Import / export | Transform external tabular data through mapping and validation | Not a generic file upload queue |
| Create / edit form | Capture and validate one record | Not a full settings page shell |
| Empty state & recovery | Help a user recover from a genuinely empty context | Not a generic error page |
| Kanban board | Move work between visual workflow stages | Not a generic task list |
| Preference controls | Change a focused group of personal preferences | Not the settings navigation/page shell |
| Invite team members | Create, track and revoke pending invitations | Does not administer existing members |
| Notification center | Review actionable unread notifications | Not a passive event timeline |
| Onboarding checklist | Guide a new user through setup milestones | Not a generic task-management board |
| Role & permission management | Define role capabilities and protect system roles | Does not manage individual member lifecycle |
| Settings layout | Provide settings navigation, draft changes and save/cancel behaviour | Not the individual preference controls themselves |
| User management | Search existing members, change assigned roles and suspend/reactivate access | Does not create invitations |
| Workspace switcher | Change the active workspace context | Not workspace administration |
| Session management | Inspect and revoke active authenticated sessions | Not an audit history |
| API key management | Create, label and revoke machine credentials | Not third-party OAuth connections |
| Checkout flow | Collect and confirm a customer's order and payment details | Not an internal approval process |
| Support inbox | Triage and respond to customer support cases | Not customer self-service article discovery |
| Approval workflow | Review a submitted request and record a decision | Not a generic multi-step customer checkout |
| File upload | Queue, inspect and remove uploaded files | CSV mapping and validation belong to Import / export |
| Activity feed | Present a human-readable timeline of relevant product events | Not a compliance-grade audit trail |
| Audit log | Search attributable, security-relevant workspace events | Not a general activity feed or webhook delivery log |
| Webhook delivery log | Inspect endpoint delivery attempts and retry failures | Not an audit trail of user actions |
| Integration connections | Connect/disconnect third-party services and show connection state | API key lifecycle is separate |
| Privacy requests | Submit and track data-subject requests | Not a generic support ticket |
| Product catalogue | Discover purchasable products by category and search | Not a generic record directory |
| Help center discovery | Find self-service help topics and articles | Not the support-agent inbox |
| Pricing comparison | Compare commercial plans and included capabilities | Does not manage an active subscription or invoice |
| Billing & invoices | Review billing history, payment methods and invoices | Does not compare prospective plan tiers |
| Usage & limits | Monitor consumption against quotas and reset periods | Does not own plan pricing |

### Removed or reclassified entries

- **Profile summary** is a profile-header composition, not a distinct workflow pattern. It is removed from the pattern catalogue rather than kept to inflate pattern count.
- The eight website blocks are reclassified as **Marketing sections** and moved to their own library navigation. Hero, logo cloud, feature grid, testimonial, FAQ, CTA, contact form and footer are page content blocks—not product workflow patterns.
- User management no longer creates invitations. That lifecycle belongs to Invite team members; User management now only operates on existing member records.
- The `file-upload` pattern remains distinct from CSV import/export: one manages a file queue, the other maps and validates structured data.

## Authentication template contract

Authentication is a page-level template family. Email and phone sign-in are configuration variants of one **Sign-in** template, not two separate templates. The sign-in page exposes a typed `loginMethod` configuration (`email` or `phone`) and the documentation preview lets consumers switch between them.

The remaining distinct authentication page purposes are:
- Registration
- One-time code verification
- Password recovery request
- Password reset
- Email verification
- Multi-factor challenge
- Invitation acceptance

The former `/templates/mobile-login` route remains a compatibility redirect to `/templates/login?method=phone`; it is not a separately registered template.

## Template standards

Every template must define:
- A complete page-level experience, not an isolated card or form.
- Typed configuration for content, brand, layout and supported authentication/workflow variants.
- Explicit state ownership and callback contracts; no hidden network or persistence behaviour.
- Responsive behaviour and meaningful loading, error, empty and success states.
- Keyboard and assistive-technology behaviour.

## Pattern quality gate

Before adding or retaining a pattern, record its user problem, expected outcome, non-overlapping boundary, reusable contexts, state model, interactions and accessibility expectations. A pattern should be removed or reclassified if its value is only visual composition.

## Current implementation note

Twenty-five workflow patterns now live in independent modules with a shared typed support layer and registry. The eight core product patterns still share a legacy stateful showcase and must be split before this milestone can be certified. Do not treat a catalogue entry as production-ready until its implementation is isolated, documented and tested independently.
