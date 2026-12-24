# Accessibility Standards

Accessibility is a component-level requirement, not a final visual polish task. Use semantic HTML first, preserve native browser behaviour, and add ARIA only when native semantics are insufficient.

## Component implementation checklist

- [ ] Every interactive control has a programmatic name.
- [ ] Form fields have associated labels and connected helper/error text.
- [ ] Invalid fields expose `aria-invalid` and their error message through `aria-describedby`.
- [ ] Focus indicators remain visible in every theme and state.
- [ ] Keyboard users can reach and operate every interactive element.
- [ ] Composite widgets implement their expected keyboard model.
- [ ] Dialogs have unique title IDs, optional description IDs, Escape handling and sensible focus behaviour.
- [ ] Tooltips associate the description with the actual trigger element.
- [ ] Tabs expose selected state, panel relationships and arrow-key navigation.
- [ ] Status updates use an appropriate live region without announcing decorative content.
- [ ] Decorative icons and visual-only separators are hidden from assistive technology.
- [ ] Motion respects `prefers-reduced-motion`.
- [ ] Content reflows without unintended horizontal page scrolling at narrow viewports.
- [ ] Colour is never the only way to communicate status or meaning.

## Keyboard interaction expectations

| Component | Expected keyboard behaviour |
| --- | --- |
| Button, link, checkbox, radio, switch | Native keyboard interaction |
| Dialog | Focus enters the modal; Tab remains in the modal; Escape requests close; focus returns to the invoking control |
| Tabs | Tab enters the active tab; arrow keys move between enabled tabs; Home/End move to first/last enabled tab |
| Combobox | Arrow keys move through enabled results; Home/End move to first/last; Enter selects; Escape closes without losing input focus; Tab closes and continues normal focus order |
| MultiSelect | Search input exposes the active option; arrow keys skip disabled/unavailable options; Home/End move to first/last; Enter toggles; Escape closes and restores trigger focus |
| DatePicker | Arrow keys move by day/week; Home/End move to week boundaries; PageUp/PageDown change month; date bounds are respected; Escape restores trigger focus; Tab closes and continues focus order |
| DateRangePicker | Each date field follows the DatePicker keyboard model; start/end bounds remain consistent; native form reset restores both default dates |
| TimePicker | Uses the native time input keyboard model; min/max/step and required state remain native; native form reset restores defaultValue |
| Accordion | Native disclosure behaviour; Enter/Space toggles the summary |
| Dropdown disclosure | Native summary/details keyboard behaviour; menu actions remain reachable with Tab |
| Tooltip | Description is available when its trigger receives focus; tooltip is not a separate tab stop |
| Pagination | Previous/Next controls expose disabled states and page changes are announced |

## Manual validation matrix

**Milestone D status: OWNER-APPROVED WAIVER (2026-12-24).** Hands-on checks below are deferred by explicit product-owner approval for this milestone. They have not been performed and are not marked as passed. Automated coverage is not a substitute, and this waiver does not authorize a WCAG conformance claim. Revisit these checks before claiming accessibility conformance or promising verified assistive-technology support.

| Area | Validation |
| --- | --- |
| Keyboard-only | Complete navigation and form submission without a pointer |
| Focus | Confirm visible focus and sensible focus order |
| Screen reader | Check names, roles, states, descriptions and live announcements |
| Zoom/reflow | Check 200% zoom and narrow mobile widths |
| Themes | Review light, dark and system modes |
| Motion | Enable operating-system reduced motion |
| Contrast | Measure text, controls, focus indicators and status colours |
| Dialog | Verify initial focus, Tab/Shift+Tab containment, Escape and focus return |
| Forms | Verify labels, required state, errors and helper text |
| Combobox / MultiSelect | Verify disabled options, active-descendant relationships, keyboard navigation, selection limits, Escape/focus behaviour, form submission and native form reset |
| Date/time controls | Verify date bounds, calendar focus entry/exit, required/error descriptions, controlled updates, named form values and native reset for DatePicker, DateRangePicker and TimePicker |

## Automated checks

The GitHub Actions workflow runs TypeScript typechecking, a production build and an independent packed-package consumer check on pull requests. The full Playwright browser suite and axe-core accessibility smoke scan run on pushes to `main` or through a manual full-suite workflow dispatch; targeted browser tests can be dispatched when needed. Browser coverage includes portal navigation, appearance controls, representative component documentation and selected component interactions. The axe scan currently runs against the initial portal view; it is not a full scan of every route or interactive state.

Automated checks are regression signals, not WCAG conformance certification. They cannot validate every keyboard workflow, screen-reader announcement, focus transition, visual focus treatment, content quality or human usability. Expand route and component-state coverage as the library grows, and continue the manual checks above.

Run locally:

```bash
npm run build
npx playwright install chromium
npm run test:e2e
```

## Release rule

A component is not marked accessibility-validated solely because it uses semantic tags or ARIA attributes. For Milestone D, manual validation is explicitly waived by the product owner (2026-12-24), not passed. Keep this limitation visible; do not claim WCAG conformance or completed screen-reader/visual verification until those checks are actually performed.
