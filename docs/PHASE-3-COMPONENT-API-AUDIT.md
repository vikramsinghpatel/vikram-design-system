# Phase 3 — Production Component API & Behaviour Audit

**Status:** Baseline inventory and gap audit complete. Remediation and acceptance testing remain in progress.  
**Audited revision:** `b6334cfd98f1bcb6cb4567b31b3b87e7b11469ca`  
**Scope:** The React package's public component surface under `src/components/ui`, its export barrels, and the existing Playwright coverage.

## 1. Public component inventory

The package currently exposes 41 React components across eight families. This is an inventory of the current surface, not a target component count.

| Family | Public components |
|---|---|
| Actions | Button, DropdownMenu, IconButton |
| Data display | Table, AvatarGroup |
| Feedback | Badge, Alert, Tooltip, Avatar, Toast, EmptyState |
| Forms | Input, Textarea, Select, Checkbox, RadioGroup, Switch, DatePicker, Slider, SearchInput, FileUpload, ToggleGroup, DateRangePicker, MultiSelect, Combobox, TimePicker |
| Layout | Accordion, Card, Separator |
| Loading | Skeleton, SkeletonText, SkeletonCard, Spinner, Progress |
| Navigation | Tabs, Breadcrumbs, Pagination, CommandPalette |
| Overlays | Dialog, AlertDialog, Drawer |

Public exports are assembled through the family barrels in `src/components/ui/*/index.ts`, the root `src/components/ui/index.ts`, and `packages/react/src/index.ts`. Implementations remain single-sourced under `src/components/ui`.

## 2. Existing contract patterns

### Controlled and uncontrolled state

| Component(s) | Current state contract |
|---|---|
| DatePicker, Slider, SearchInput, ToggleGroup, DateRangePicker, TimePicker, Combobox, MultiSelect | Controlled `value` plus `defaultValue` fallback |
| Select | Controlled `value` plus `defaultValue` fallback |
| RadioGroup | Native uncontrolled `defaultChecked` or controlled `checked` derived from `value` |
| Switch | Controlled only: `checked` + `onChange` |
| Tabs | Controlled only: `value` + `onChange` |
| Dialog, AlertDialog, Drawer | Controlled visibility: `open` + close/confirm callbacks |
| CommandPalette, DropdownMenu, Tooltip | Internal interaction state |
| Button, IconButton, Badge, Alert, Avatar, Table, Card, Separator, Accordion, loading and static feedback components | Primarily presentational or native disclosure semantics |

Do not force every component into controlled/uncontrolled parity. Stateful contracts should reflect the interaction model and be explicit in the public API documentation.

### Callback contracts

- Most custom selection controls report the selected value directly.
- `Select.onChange` currently reports a small event-shaped object with `target.value` and `currentTarget.value`, unlike the value-based callbacks on other custom selection controls.
- Native form controls such as Input, Textarea and Checkbox retain native React event/attribute contracts.
- Dialog and overlay callbacks express intent (`onClose`, `onConfirm`); the consumer remains responsible for application state and business logic.

**Compatibility decision required:** Do not silently change `Select.onChange`. Evaluate a value-oriented additive callback (for example, `onValueChange`) and a documented migration/deprecation path before changing the existing callback.

### Extension and typing

- Native button attributes are inherited by Button; native input/textarea attributes are inherited by Input and Textarea.
- Several custom widgets expose only a selected subset of native attributes.
- `className` is available on many, but not all, components. `style` and native element refs are not consistently exposed.
- Most component prop interfaces are module-private. Consumers can infer props through JSX, but cannot consistently import named prop types for wrappers, adapters or shared abstractions.
- The package root re-exports component values and selected data types; the public type surface needs an intentional export policy.

## 3. Evidence-led findings

### P1 — Resolve before calling the component API stable

1. **Callback naming inconsistency:** Select's event-shaped `onChange` differs from value-based callbacks on other custom selection widgets. Preserve compatibility and introduce a deliberate migration path rather than a breaking rename.
2. **Ref support is inconsistent:** Native controls and buttons should support refs when consumers need focus management, form-library integration or measurement. Composite widgets should expose only the meaningful trigger/input ref, not internal implementation nodes.
3. **Public prop types are not consistently exported:** Define which component prop types are public and export them deliberately from the package entry point.
4. **Extension contract is inconsistent:** Document and standardize `className`, `style` and native attribute passthrough where semantically safe. Do not spread arbitrary props onto composite roles or internal nodes.
5. **Form integration needs a component-by-component check:** Verify names, values, required state, native validation, disabled state, autofill and reset behaviour. Custom Select and MultiSelect currently use hidden inputs for form submission/required validation; these need browser-level coverage beyond visual interaction tests.

### P2 — Complete through targeted component remediation

1. **Controlled/uncontrolled semantics:** Verify initial defaults, controlled updates, clear/reset behaviour, empty-string values, changing option lists and switching ownership. Keep controlled-only APIs where they are intentional.
2. **Composite keyboard contracts:** DropdownMenu, Tabs, Combobox and MultiSelect now have explicit arrow-key, Home/End, disabled-option and focus regression coverage. Continue the same acceptance audit for Select, DatePicker, DateRangePicker, TimePicker and CommandPalette, including typeahead and focus entry/exit.
3. **Accessible relationships:** Verify labels, descriptions, errors, required/invalid states, selected/current state, listbox ownership and live announcements across all relevant states.
4. **Overlay behaviour:** Verify native modal dialog behaviour, initial focus, Tab/Shift+Tab containment, Escape, backdrop policy and focus return for Dialog, AlertDialog and Drawer.
5. **Data and feedback states:** Verify Table semantics and keys, AvatarGroup overflow announcements, Toast live-region behaviour, Progress values, and empty/no-result/loading presentations.
6. **Responsive and content resilience:** Verify long labels, large option sets, narrow viewports, zoom/reflow, touch targets and non-English/localised content. DatePicker currently formats its accessible day labels using the English locale; locale support or an explicit English-only contract must be decided.

### P3 — Documentation and polish

1. Publish a prop/API reference, usage example and state guidance for every public component.
2. Document whether each component is controlled, uncontrolled, internally stateful or presentational.
3. Document keyboard interaction and consumer responsibilities for overlays, live regions, icons and fonts.
4. Add migration notes for any additive or breaking API changes.

## 4. Existing test coverage baseline

The repository has an expanding Playwright suite in `tests/portal.spec.ts`; current coverage includes dedicated keyboard and form-regression cases for the composite controls. They cover important portal flows and selected component interactions, including Select, DatePicker, DateRangePicker, FileUpload, MultiSelect, Dialog, AlertDialog, Drawer, Combobox, IconButton, CommandPalette, AvatarGroup and TimePicker.

This is useful integration evidence, but it is not yet a complete component contract suite:
- Many public components and their state permutations are not independently tested.
- The automated axe assertion is scoped to the core portal view, not every component/state combination.
- A portal test does not replace an independent consumer-package component test.
- Manual keyboard and screen-reader checks still need recorded results.

Do not weaken existing assertions to make new tests pass. Fix defects at the component source.

## 5. Phase 3 implementation order

1. **API contract decisions:** publish conventions for callbacks, controlled/uncontrolled state, refs, native attributes, className/style and exported prop types.
2. **Low-risk foundational components:** actions, layout, feedback, loading and data display.
3. **Form controls:** native form integration, controlled/uncontrolled behaviour, validation and reset semantics.
4. **Composite widgets:** keyboard/focus contracts for dropdowns, select-like controls, tabs, command palette and date/time pickers.
5. **Overlays:** modal semantics and focus behaviour.
6. **Consumer verification:** add focused component tests and exercise public APIs in the independent consumer fixture.
7. **Documentation and release gate:** publish API/state/keyboard examples and migration notes; run build, consumer package test, Playwright and accessibility checks.

## 6. Guardrails

- Keep component implementations single-sourced.
- Preserve current public behaviour unless a documented compatibility decision authorizes a change.
- Do not add variants, boolean props or components without a concrete consumer use case.
- Do not introduce product-specific business logic into shared components.
- Do not mark manual accessibility checks complete based on automated tests alone.
- Keep the Phase 1 manual visual review open until separately confirmed.

## 7. Audit conclusion

The current library already has a substantial and functioning component surface. Phase 3 is primarily a contract, consistency, accessibility and test-evidence effort—not a component-count expansion or wholesale redesign.

**Current result:** inventory complete; API inconsistencies and verification gaps recorded; implementation and exit criteria remain open.


## 8. Phase 3.9 — Composite searchable form controls

**Scope:** Combobox and MultiSelect keyboard interaction, focus, accessible relationships, form integration, public prop types, documentation and browser regression coverage.

- [x] Skip disabled options during keyboard navigation.
- [x] Add Home/End navigation and active-descendant relationships.
- [x] Keep Combobox input focus on Escape and restore the committed selection.
- [x] Restore MultiSelect trigger focus on Escape and Done.
- [x] Prevent option controls from becoming nested interactive elements inside listboxes.
- [x] Announce MultiSelect selection-count changes.
- [x] Preserve selected values and enforce disabled/max-selected options.
- [x] Restore uncontrolled defaults on native form reset.
- [x] Export the option and prop types for both public components.
- [x] Add keyboard, focus, disabled-option and form-reset Playwright regressions.
- [x] Document keyboard and form behaviour in the component examples and accessibility standards.

**Exit gate:** production build, independent consumer-package check, complete Playwright suite and CI accessibility smoke scan must pass. Manual screen-reader validation remains a separate release activity.


## 9. Phase 3.10 — Date and time form controls

**Scope:** DatePicker, DateRangePicker and TimePicker keyboard/focus behaviour, accessible state, controlled/uncontrolled semantics, form integration, public prop types, examples and browser regression coverage.

- [x] DatePicker respects date bounds during keyboard navigation and uses the browser locale for formatted date labels.
- [x] DatePicker closes on Tab without stealing focus and restores focus on Escape.
- [x] DatePicker restores its uncontrolled default value and calendar month on native form reset.
- [x] DateRangePicker restores both default dates on native form reset and exposes named start/end values.
- [x] DateRangePicker exposes fieldset-level error and helper descriptions.
- [x] TimePicker restores its uncontrolled default value on native form reset.
- [x] Export DatePickerProps, DateRangePickerProps and TimePickerProps from the public forms entry point.
- [x] Add reset, bounds, keyboard and form-contract Playwright regressions.
- [x] Update component playground examples and accessibility standards.

**Exit gate:** production build, independent consumer-package check, complete Playwright suite and CI accessibility smoke scan must pass. Manual screen-reader validation remains a separate release activity.
