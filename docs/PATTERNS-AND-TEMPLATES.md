# Pattern and template classification

## Purpose

This design system prioritises reusable product patterns. Patterns are the primary bridge between the shared component library and the workflows used across products. Templates are intentionally limited until complete product page structures are defined from real product requirements.

## Definitions

### Component
A discrete UI building block with a defined API and states (for example, Button, Dialog, Table, Search input).

### Pattern
A reusable solution to a recurring user interaction or workflow. A pattern combines components, content structure, interaction rules, accessibility behaviour, and relevant states. It should be reusable in more than one product context and have a distinct purpose.

Examples: searchable directory, list–detail, bulk actions, approval workflow, Kanban board, product catalogue discovery, help-center discovery.

### Template
A complete page-level experience or reusable page structure. It must show the page context, not only the central content region. Include the page header/branding, navigation or menus where the experience requires them, the complete main content, and footer or supporting page regions where appropriate. Authentication screens are a valid exception to conventional site navigation when a focused, standalone auth experience is the intended design.

A template is not a card, section, form, table, dashboard widget, or isolated workflow. It should be usable as a starting point for a complete product page.

## Classification rules

1. Classify by user purpose and level of composition, not by label or route.
2. Do not create a pattern that substantially duplicates another pattern's problem, workflow, or outcome.
3. Do not keep a partial page under Templates merely because it has a route or page heading.
4. If a screen is a composition of existing patterns, reuse those patterns rather than registering another overlapping pattern.
5. Promote a screen to Templates only after the full page structure and responsive behaviour are designed.
6. Keep page-specific patterns generic enough to work with different domain content.
7. Every pattern must document its purpose, key states, interactions, and accessibility expectations.

## Current classification decisions

- Dashboard overview remains a pattern; the partial admin dashboard preview is not a separate template.
- Product and order management screens are covered by data-table and directory patterns; they are not separate templates.
- CRM contacts is covered by searchable-directory and list–detail patterns.
- Pricing comparison remains a pattern; a complete pricing page template is deferred.
- Settings layout remains a pattern; a complete account settings page template is deferred.
- Profile summary and list–detail remain patterns; the partial customer profile preview is not a separate template.
- Project board is represented as a Kanban board pattern.
- Storefront product discovery is represented as a product catalogue pattern.
- Help article discovery is represented as a help-center pattern.
- Marketing page sections remain patterns; a complete landing page template is deferred until its header, navigation, full content structure, and footer are included.
- Dedicated sign-in, registration, verification, recovery, MFA, and invitation acceptance experiences remain full-screen authentication templates. The generic combined authentication preview is removed because it overlaps dedicated flows.

## Review gate for new entries

Before adding an entry, record:
- The distinct user problem it solves.
- Why existing components and patterns do not already solve it.
- Its reusable scope and intended product contexts.
- The key interaction, loading, empty, error, success, and permission states that apply.
- Keyboard and assistive-technology behaviour.
- For templates, the complete page regions and responsive page shell.

Do not use entry counts as a quality target.
