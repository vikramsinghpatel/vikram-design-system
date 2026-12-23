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
| Tabs | Tab enters the active tab; arrow keys move between tabs; Home/End move to first/last |
| Accordion | Native disclosure behaviour; Enter/Space toggles the summary |
| Dropdown disclosure | Native summary/details keyboard behaviour; menu actions remain reachable with Tab |
| Tooltip | Description is available when its trigger receives focus; tooltip is not a separate tab stop |
| Pagination | Previous/Next controls expose disabled states and page changes are announced |

## Manual validation matrix

Run these checks on the portal and representative component examples before calling a release accessible.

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

## Automated checks

The current CI gate runs TypeScript typechecking and a production Vite build. It does not yet run browser-based accessibility tests. Do not treat a passing build as an accessibility audit.

Next automation candidate: add a browser test runner and axe-based checks for the portal's core routes and representative component states. Keep manual keyboard and screen-reader checks in the release checklist because automated scans cannot validate all interaction quality.

## Release rule

A component is not marked accessibility-validated solely because it uses semantic tags or ARIA attributes. Record manual validation separately from implementation status, and document known limitations honestly.
