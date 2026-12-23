# UI Library Coverage Roadmap

> Product direction: a modern, crisp, Apple-inspired React UI library for real product interfaces. This is a coverage catalogue and implementation standard, not a commitment to ship every item in one release.

## Design direction

- Quiet, precise interfaces: strong typography, generous spacing, restrained borders, subtle depth, and purposeful hierarchy.
- Neutral-first surfaces with controlled semantic colour. Avoid gradients, glass, glow, oversized radii, and animation as default decoration.
- Motion should clarify state changes, hierarchy, or navigation; respect reduced-motion preferences.
- Every example must look credible with realistic content at desktop, tablet, and mobile widths.
- Components need documented variants, sizes, states, composition examples, keyboard behaviour, and accessible names.
- Prefer semantic HTML and accessible primitives. Custom controls must implement focus management, keyboard interaction, and ARIA patterns rather than merely looking native.
- Keep primitives, composed patterns, and full-page templates distinct. Do not create duplicate components for cosmetic differences.

## Coverage model

Each catalogue item should have:
1. A default example and meaningful visual variants.
2. Size options where size changes the component's role or density.
3. States: default, hover, focus-visible, active, disabled, loading, selected, invalid, success, empty, and read-only as relevant.
4. Leading/trailing icon, icon-only, text-only, and destructive/quiet forms where relevant.
5. Responsive behaviour and long-content behaviour.
6. Keyboard and screen-reader behaviour.
7. Code example that shows only the component API, formatted as readable JSX.
8. Usage guidance: when to use, when not to use, and composition notes.

## 1. Components

### Actions
- Button: primary, secondary, outline, ghost, destructive, link; xs/sm/md/lg; loading, disabled, full-width, icon-leading, icon-trailing, icon-only, text-only, button group, split button.
- Icon button: standard, subtle, outline, destructive; sizes; tooltip and accessible label.
- Button group / segmented control.
- Dropdown menu: action, checkbox, radio, nested submenu, destructive item, shortcut hint.
- Context menu.
- Command palette / command menu.
- Link: inline, standalone, external, subtle, destructive.
- Copy button, share button, floating action button.

### Forms and input
- Text input: text, email, password, search, number, tel, URL; leading/trailing adornments; clearable; character count; prefix/suffix.
- Textarea: fixed, auto-grow, character count.
- Label, helper text, error message, field wrapper, fieldset, form section.
- Select: standard, searchable, grouped, multi-select, creatable, clearable, async loading.
- Combobox / autocomplete.
- Checkbox: checked, unchecked, indeterminate; checkbox group.
- Radio group: card, inline, stacked.
- Switch: labelled, compact, with description.
- Toggle group: single/multiple selection.
- OTP / PIN input.
- Password field with visibility toggle and strength meter.
- Date picker, date range picker, calendar, time picker, date-time picker.
- Slider and range slider.
- File input, dropzone, file list, upload progress, upload error.
- Tag/chip input.
- Input OTP, input group, phone input.
- Color picker.
- Rating input, quantity stepper.
- Form validation summary and inline validation states.

### Navigation
- Header / navbar: marketing, app, minimal, sticky, transparent, mobile.
- Sidebar: expanded, collapsed, icon-only, nested groups, mobile drawer.
- Tabs: underline, pills, vertical, icon tabs, closable.
- Breadcrumbs, pagination, stepper / progress navigation.
- Navigation menu, mega menu, bottom navigation, pagination links.
- Command/search navigation, anchor navigation, skip link.
- Footer: simple, multi-column, CTA + footer, legal footer.

### Layout and surfaces
- Card: basic, interactive, selectable, horizontal, metric, media, pricing, bordered, elevated, quiet.
- Section, container, stack, cluster, grid, split layout, divider.
- Accordion: single, multiple, bordered, flush.
- Collapsible panel.
- Aspect ratio, scroll area, resizable panels, splitter.
- Bento grid, feature tile, content panel, inset panel.
- Modal/dialog, alert dialog, drawer/sheet, popover, tooltip, hover card.
- Command surface, floating panel.

### Feedback and status
- Badge / status badge / dot indicator.
- Alert / callout / inline message.
- Toast / snackbar / notification.
- Progress bar, circular progress, step progress.
- Spinner, skeleton, shimmer.
- Empty state, error state, success state, offline state.
- Confirmation panel, destructive confirmation.
- Validation summary, form field error, banner.
- Loading button, optimistic update feedback.

### Data display
- Table: basic, compact, striped, selectable, sortable, expandable, sticky header, row actions.
- Data grid: column resize/reorder/pinning, density, visibility, bulk selection.
- List: basic, divided, interactive, selectable, grouped, virtualised.
- Description list / key-value pairs.
- Stat / KPI card, trend indicator, metric comparison.
- Avatar, avatar group, user identity.
- Timeline, activity feed, audit log.
- Calendar / agenda, event card.
- Chart containers and chart primitives: line, area, bar, stacked bar, donut, pie, scatter, funnel, radar, heatmap, sparkline.
- Data visual legends, axis labels, chart tooltip, chart empty state.
- Code block, inline code, copyable value, log viewer.
- Image, image gallery, carousel, video preview.
- Rating, review summary, testimonial quote.

### People, commerce and specialised UI
- Profile header, organisation switcher, team member row.
- Product card, product gallery, price display, inventory indicator.
- Cart line item, order status, payment method, invoice summary.
- File tile, attachment list.
- Map preview, location row.
- AI assistant message, chat composer, prompt suggestions, thinking/progress state (optional specialised family).
- Rich text editor shell and mention/autocomplete patterns (only when real editor behaviour is implemented).

## 2. Patterns

### Marketing and acquisition
- Announcement bar, hero, split hero, product screenshot hero, logo cloud.
- Feature grid, bento feature section, benefits, how-it-works, comparison section.
- Testimonials, customer logos, case study, metrics/social proof.
- Pricing table, plan comparison, FAQ, CTA band, newsletter signup.
- Contact form, sales contact, demo request, lead capture.
- Blog index, article layout, author profile, related posts.
- Header mega-menu, mobile navigation, multi-column footer.

### Authentication and identity
- Sign-in (email/password, magic link, social sign-in).
- Registration, invite acceptance, organisation/workspace creation.
- OTP / email code / phone verification.
- Forgot password, reset password, password expired.
- Email verification, resend verification, verification success.
- MFA setup, authenticator challenge, recovery codes.
- Passkey / SSO entry, session expired, account locked.
- Terms consent, age/region confirmation where appropriate.
- Authentication split layout and compact modal auth.

### Onboarding and activation
- Welcome screen, product tour, checklist, progressive profiling.
- Workspace setup, invite teammates, connect integration.
- Empty dashboard with first action, sample data mode.
- Import data, CSV mapping, migration progress.
- Setup completion and next-best-action.

### Application and dashboard
- App shell: header + sidebar + content + contextual panel.
- KPI overview, analytics dashboard, operational dashboard.
- Date range / filter toolbar, saved views, global search.
- Table with sort/filter/bulk actions, column chooser, export.
- Detail page with tabs, metadata, activity and actions.
- Create/edit form, multi-step form, review/confirm.
- Master-detail split view, list-detail, kanban board.
- Activity feed, timeline, notifications, comments and mentions.
- Task assignment, approval queue, status workflow.
- Import/export, bulk edit, archive/restore.

### Account and settings
- Profile overview and edit profile.
- Personal preferences, theme/language/timezone.
- Notification preferences.
- Password/security, active sessions, MFA, connected apps.
- Billing overview, plan selection, payment methods, invoices.
- Team members, invitations, roles and permissions.
- Organisation/workspace settings, API keys, integrations.
- Danger zone, delete account, transfer ownership.

### Administration and operations
- Admin overview, user directory, user detail.
- Roles and permission matrix.
- Access requests, approvals, moderation queue.
- Audit log, system activity, security events.
- Feature flags, configuration, integrations.
- Support inbox, ticket detail, customer timeline.
- Content management, categories/tags, publishing workflow.
- Inventory, orders, refunds, subscriptions, payouts.
- System health, usage limits, billing and quota.

### Commerce
- Category listing, product listing, search results, filters/sort.
- Product detail, gallery, variants, stock and delivery estimate.
- Wishlist, compare products, cart, mini-cart.
- Checkout steps, address book, shipping, payment, review.
- Order confirmation, order tracking, returns/refunds.
- Customer account, order history, saved addresses.
- Subscription selection, plan upgrade/downgrade, cancellation.

### Support and communication
- Help centre, category index, searchable FAQ.
- Contact support, support ticket form, inbox and conversation.
- Live chat launcher, chat transcript, attachments.
- Notification centre, notification preferences.
- Feedback form, report issue, status page.
- Comment thread, mention picker, discussion panel.

### Content and publishing
- Blog/article layout, editorial listing, author page.
- Rich text content sections, media embed, quote/callout.
- Content editor shell, draft/published states.
- Search results, filters, pagination.
- Changelog, release notes, documentation page.

## 3. Full-page templates

Templates are page-level compositions. Each should have useful variants, not just colour changes.

- Marketing: SaaS landing, product landing, startup, agency, portfolio, waitlist, coming soon, pricing, about, contact, careers, blog, article.
- Auth: sign-in, sign-up, OTP, forgot password, reset password, email verification, MFA, invite acceptance, SSO.
- App: dashboard, analytics, CRM, project management, task board, calendar, inbox, file manager, reports.
- Account: profile, public profile, account settings, preferences, security, billing, notifications, team management.
- Admin: admin dashboard, user management, roles/permissions, audit log, moderation, content management, system settings.
- Commerce: storefront, category listing, product detail, cart, checkout, order confirmation, order tracking, customer account.
- Support: help centre, FAQ, support portal, ticket inbox, ticket detail, status page.
- Content: blog index, article, documentation, changelog, resource library.
- Specialised: AI workspace, chat assistant, data explorer, analytics report, onboarding wizard.

### Template variants

- Density: comfortable / compact.
- Navigation: sidebar / top navigation / minimal.
- Content width: narrow / standard / wide.
- Theme: light / dark / system.
- Page state: default / empty / loading / error / permission denied.
- Data state: realistic sample / no data / long content / high density.
- Responsive: desktop / tablet / mobile.
- Layout variations should change information architecture only when the use case warrants it.

## 4. Quality gates before an item is marked complete

- Visual: matches the system's calm, crisp visual language; no arbitrary decoration.
- Functional: every visible control works; no dead links or fake buttons.
- Responsive: no horizontal overflow; menus and overlays fit the viewport.
- Accessibility: semantic structure, labels, keyboard support, visible focus, screen-reader state, reduced motion.
- API: controlled/uncontrolled support where appropriate, typed props, composable slots.
- Documentation: variants, sizes, states, do/don't guidance, readable JSX example.
- Testing: unit/interaction tests for behaviour and Playwright smoke coverage for critical journeys.

## 5. Research references

- [BoardUI](https://www.boardui.com/) — modern dashboard-first React library; component breadth, chart families, agentic UI and complete dashboard templates.
- [Radix Primitives](https://www.radix-ui.com/primitives/docs/components) — accessible primitives, interaction contracts, focus and keyboard behaviour.
- [Radix accessibility guidance](https://www.radix-ui.com/primitives/docs/overview/accessibility) — WAI-ARIA patterns and assistive technology expectations.
- [Aceternity UI components](https://ui.aceternity.com/components) and [blocks](https://ui.aceternity.com/blocks) — expressive marketing components, hero/CTA/pricing/auth blocks and motion.
- [Magic UI](https://magicui.design/docs) — marketing-oriented blocks and visual storytelling.
- [Tailwind UI](https://tailwindui.com/) — broad Marketing, Application UI and Ecommerce coverage.
- [React Aria Components](https://react-spectrum.adobe.com/react-aria/components.html) — accessible component behaviour and complex input patterns.
- [shadcn/ui](https://ui.shadcn.com/docs/components) — composable component catalogue and copy-into-project developer experience.

## 6. Implementation order

1. Complete core primitives and variants: actions, fields, selection, overlays, navigation, feedback.
2. Complete authentication and account journeys.
3. Complete marketing page sections and full landing-page templates.
4. Complete app shell, dashboard, tables, analytics, detail and workflow patterns.
5. Complete admin, commerce and support journeys.
6. Add specialised visualisations and AI-specific components only after core behaviour and visual quality are stable.

Do not optimise for item count. A smaller, coherent and working library is better than a large catalogue of superficial examples.
