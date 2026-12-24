# @vikram-singh-patel/design-system

Shared React component library and design tokens for independently branded products.

## Requirements

- React 19
- React DOM 19
- TypeScript 5.8+ (for TypeScript consumers)

## Install

```bash
npm install @vikram-singh-patel/design-system
```

## Setup

Import the compiled stylesheet once in your application entry point. It includes the design tokens, semantic theme variables and the utility styles required by the library components. It does not include Tailwind Preflight.

```tsx
import "@vikram-singh-patel/design-system/styles.css";
import { ThemeProvider } from "@vikram-singh-patel/design-system";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultAppearance="system" defaultBrand="default">
    <App />
  </ThemeProvider>,
);
```

## Components and public types

Components and their supported public TypeScript types are exported from the package root. Internal source paths are not public API.

```tsx
import {
  Alert,
  Badge,
  Button,
  Card,
  Dialog,
  Input,
  Select,
  Table,
} from "@vikram-singh-patel/design-system";
import type {
  DialogProps,
  InputProps,
  SelectProps,
  TableProps,
} from "@vikram-singh-patel/design-system";
```

Native input, textarea, checkbox and button contracts accept their corresponding React attributes and refs. Composite controls expose purpose-specific props; do not assume that every component forwards a DOM ref.

`Select.onChange` currently uses an event-shaped callback with `target.value` and `currentTarget.value`. Other custom selection controls generally report the selected value directly. Preserve this distinction when wrapping controls.

See [Component API contracts](https://github.com/vikramsinghpatel/vikram-design-system/blob/main/docs/COMPONENT-API-CONTRACTS.md) for state ownership, callbacks, refs and accessibility responsibilities.

## Theming

Use `ThemeProvider` to scope appearance and brand settings. Built-in brands are `default`, `ocean` and `forest`. A product can also provide typed semantic token overrides through `themeTokens`.

```tsx
<ThemeProvider
  defaultAppearance="light"
  defaultBrand="ocean"
  persist={false}
  themeTokens={{ "--vds-color-primary": "#174ea6" }}
>
  <App />
</ThemeProvider>
```

The provider persists appearance and brand by default. Set a unique `storageKey` when an application intentionally mounts independently persisted providers.

## Icons and assets

The current public component package does not bundle icon fonts or image assets. Consumers can provide icon React elements as part of component content. If a product uses the Material Symbols font elsewhere in its UI, that font remains a product-level asset and must be loaded by the consuming application.

## Upgrading

Follow the package changelog and the repository's [release policy](https://github.com/vikramsinghpatel/vikram-design-system/blob/main/docs/PACKAGE-RELEASES.md). Pin or update the package version through the consuming application's package manager; review breaking-change notes before moving to a new major version.

## Styling contract

- Import `@vikram-singh-patel/design-system/styles.css` once.
- Use the semantic `--vds-*` tokens for product styling.
- The package stylesheet ships precompiled utility classes and does not require Tailwind in the consuming build.
- The stylesheet intentionally omits Tailwind Preflight to avoid resetting the host application's global elements.

## Support

The initial package support target is React 19 and modern evergreen browsers. SSR/hydration support is not currently part of the v1 support promise.


## Reusable patterns

Data-driven patterns are available from the `/patterns` entry point. They accept consumer-owned records, render functions and callbacks; they do not make assumptions about your API, router, persistence or business rules.

```tsx
import {
  DataTable,
  SearchableDirectory,
  BulkSelectionList,
  ProductCatalogue,
  ApprovalWorkflowCard,
} from "@vikram-singh-patel/design-system/patterns";
import type { DataTableColumn } from "@vikram-singh-patel/design-system/patterns";

type Customer = { id: string; name: string; plan: string };

const columns: DataTableColumn<Customer>[] = [
  {
    id: "name",
    header: "Customer",
    renderCell: (customer) => customer.name,
    getSortValue: (customer) => customer.name,
    sortable: true,
  },
];

<DataTable
  rows={customers}
  columns={columns}
  getRowKey={(customer) => customer.id}
  getSearchText={(customer) => customer.name + " " + customer.plan}
  caption="Customers"
  pageSize={10}
/>;
```

Available patterns:

- `SearchableDirectory` — searchable record lists with consumer-defined rendering.
- `BulkSelectionList` — multi-selection with consumer-owned bulk actions.
- `ProductCatalogue` — searchable/filterable product cards with a consumer-owned add action.
- `DataTable` — accessible tabular data with optional search, sorting and pagination.
- `ApprovalWorkflowCard` — review/decision UI; the consumer owns workflow state and persistence.
- `ListDetail` — searchable master/detail workspace with controlled or internal selection.
- `NotificationInbox` — all/unread notification views with consumer-owned read and activation actions.
- `MultiStepForm` — sequential form flow with optional synchronous/asynchronous step validation and consumer-owned completion.

All five patterns require the consumer to supply stable keys and presentation callbacks. Import the package stylesheet as described above.


## Authentication template

A configurable authentication layout is available from the `/templates` entry point. It provides accessible field rendering and layout only. Your application supplies the fields, identity provider, validation, routing, persistence and submit handler.

```tsx
import {
  AuthenticationTemplate,
  type AuthTemplateField,
} from "@vikram-singh-patel/design-system/templates";

const fields: AuthTemplateField[] = [
  { id: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
  { id: "password", label: "Password", type: "password", required: true, autoComplete: "current-password" },
];

<AuthenticationTemplate
  variant="sign-in"
  title="Sign in"
  fields={fields}
  submitLabel="Continue"
  onSubmit={(values) => authClient.signIn(values)}
/>;
```

Supported layout variants: `sign-in`, `sign-up`, `password-recovery`, `password-reset`, `email-verification`, `otp-verification`, `mfa-challenge` and `invitation-acceptance`. Variants identify the intended flow for styling and analytics; they do not activate an authentication flow by themselves.
