# Component API contracts

**Scope:** Component API contracts for source copied into product repositories. Copy the implementation and its required dependencies; do not install or import a package.

## Source-copy contract

```tsx
import {
  Button, Input, Select, Tabs, Dialog, Table,
} from "@vikram-singh-patel/design-system";
import type {
  ButtonProps, InputProps, SelectProps, TabsProps, DialogProps, TableProps,
} from "@vikram-singh-patel/design-system";
```

Each component family re-exports its value and supported prop/data types through `src/components/ui/<family>/index.ts`. The canonical component source lives under `src/components/ui/`. Keep the family-level source and documentation in sync when a component contract changes.

## State ownership

| Contract | Components | Consumer responsibility |
|---|---|---|
| Controlled | Button-independent form widgets where `value` / `checked` is supplied; Tabs; Dialog; Drawer | Keep the supplied state current and update it in callbacks. |
| Controlled or default-initialized | Select, DatePicker, Slider, SearchInput, ToggleGroup, DateRangePicker, TimePicker, Combobox, MultiSelect, RadioGroup | Use `value` for controlled state or `defaultValue` for initial internal state; do not switch ownership during a mounted lifetime. |
| Internal interaction state | DropdownMenu, Tooltip, CommandPalette | Use the documented callbacks for selected actions; state is not an application data store. |
| Presentational/native | Badge, Alert, Avatar, AvatarGroup, Card, Accordion, Separator, Skeleton, Spinner, Progress, Toast, EmptyState, Table, Breadcrumbs, Pagination | Supply data and content; application state and business rules remain in the product. |

A component should not gain controlled/uncontrolled variants without a real integration requirement. Preserve native HTML semantics where they already provide the right behaviour.

## Callback conventions and compatibility

- Native controls (Input, Textarea, Checkbox) retain React's native event callbacks.
- Most custom selection controls report the selected value directly.
- `Select.onChange` is intentionally retained as an event-shaped callback for compatibility: consumers read `event.target.value` or `event.currentTarget.value`.
- Tabs reports the selected tab value.
- Switch reports the next boolean checked state.
- Dialog and Drawer use intent callbacks (`onClose`); AlertDialog separates cancellation and confirmation (`onClose`, `onConfirm`).
- Shared components do not perform network requests, persistence, authorization or product-specific validation.

Do not silently normalize callback signatures in a patch release. Any future change to Select must be additive first and include migration guidance.

## Refs and native attributes

- Button exposes the native button attribute/ref contract.
- Input, Textarea and Checkbox expose their corresponding native element attribute/ref contracts.
- Other composite controls do not promise a generic DOM ref. Their internal DOM structure may change; expose a named trigger/input ref only when a concrete consumer integration requires it.
- Native attributes should be forwarded to the actual semantic control, not indiscriminately spread onto wrapper elements.
- `className` is a styling escape hatch, not a substitute for semantic variants or design tokens.

## Form integration

- Prefer native controls when the browser's native semantics and validation are sufficient.
- Custom controls must document whether they participate in form submission, how they expose `name` and value, and whether native required/reset behaviour is supported.
- A hidden input used for submission must not be treated as a substitute for accessible labelling or visible validation feedback.
- The consumer remains responsible for server validation and domain rules.
- Verify controlled and uncontrolled initial values, native form reset, required/invalid state, disabled state and submitted values in a real browser.

## Accessibility contract

- Every interactive control needs a meaningful accessible name; icon-only controls require an explicit label.
- Form fields associate visible labels, descriptions and errors with the actual control.
- Composite widgets document their keyboard model and maintain predictable focus entry, movement, exit and restoration.
- Dialog-like overlays have a title, support Escape according to their close policy, and restore focus to the opener.
- Status and alert announcements must match the urgency and lifetime of the message; avoid duplicate live-region announcements.
- Reduced-motion preferences are respected by animated components.
- Consumers remain responsible for meaningful content, correct heading hierarchy, link purpose, colour use outside the library, and product-specific accessibility.

## Release checks

For every component API change:

1. Export the public type from the component module and its family barrel.
2. Confirm the copied component source exports the required type.
3. Add or update browser tests for changed interaction, form and accessibility behaviour.
4. Run the portal typecheck/build and relevant interaction tests; verify copied source in a clean product fixture.
5. Record any manual keyboard/screen-reader checks separately. Automated axe results do not certify WCAG conformance.

## Known compatibility note

Treat these signatures as source-copy contracts. A component is not copy-ready until its full source, internal dependencies, token requirements and usage example are documented.
