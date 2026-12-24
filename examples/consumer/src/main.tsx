import React from "react";
import { createRoot } from "react-dom/client";
import {
  Badge,
  Button,
  Card,
  Input,
  Textarea,
  Checkbox,
  RadioGroup,
  Switch,
  ThemeProvider,
} from "@vikram-singh-patel/design-system";
import type {
  AccordionItem, AccordionProps, AlertDialogProps, AlertProps, AvatarGroupProps, AvatarGroupUser,
  AvatarProps, BadgeProps, BreadcrumbItem, BreadcrumbsProps, ButtonProps, ButtonVariant,
  CardProps, CheckboxProps, ComboboxOption, ComboboxProps, CommandPaletteItem, CommandPaletteProps,
  DatePickerProps, DateRangePickerProps, DateRangeValue, DialogProps, DialogRole, DialogSize,
  DrawerPlacement, DrawerProps, DrawerSize, DropdownItem, DropdownMenuProps, EmptyStateProps,
  FeedbackTone, FieldBase, FileUploadProps, IconButtonProps, InputProps, MultiSelectOption,
  MultiSelectProps, PaginationProps, ProgressProps, RadioGroupProps, RadioOption, SearchInputProps,
  SelectOption, SelectProps, SeparatorProps, SkeletonProps, SkeletonTextProps, SliderProps,
  SpinnerProps, SwitchProps, TabItem, TableColumn, TableProps, TabsProps, TextareaProps,
  TimePickerProps, ToastProps, ToggleGroupOption, ToggleGroupProps, TooltipProps,
} from "@vikram-singh-patel/design-system";
import { SearchableDirectory, BulkSelectionList, ProductCatalogue, DataTable, ApprovalWorkflowCard, ListDetail, NotificationInbox, MultiStepForm } from "@vikram-singh-patel/design-system/patterns";
import type { DataTableColumn, ApprovalDecision } from "@vikram-singh-patel/design-system/patterns";
import { AuthenticationTemplate } from "@vikram-singh-patel/design-system/templates";
import type { AuthTemplateField } from "@vikram-singh-patel/design-system/templates";
import "@vikram-singh-patel/design-system/styles.css";

const authFields: AuthTemplateField[] = [
  { id: "email", label: "Email", type: "email", required: true },
  { id: "password", label: "Password", type: "password", required: true },
];

type DemoRecord = { id: string; name: string; category: string; amount: number };
const demoRecords: DemoRecord[] = [
  { id: "a1", name: "Northwind Traders", category: "Retail", amount: 12500 },
  { id: "b2", name: "Contoso Foods", category: "Wholesale", amount: 8900 },
];
const demoColumns: DataTableColumn<DemoRecord>[] = [
  { id: "name", header: "Company", renderCell: (row) => row.name, getSortValue: (row) => row.name, sortable: true },
  { id: "amount", header: "Amount", renderCell: (row) => row.amount.toLocaleString("en-IN"), getSortValue: (row) => row.amount, sortable: true, align: "right" },
];
const approvalDecisions: ApprovalDecision<"approve" | "reject">[] = [
  { id: "approve", label: "Approve" },
  { id: "reject", label: "Reject", tone: "danger" },
];

// Compile against the published declaration surface, not source files.
const variant: ButtonVariant = "outline";
const buttonProps: ButtonProps = { variant };
const iconProps: IconButtonProps = { label: "Action", children: "..." };
const selectProps: SelectProps = { label: "Category", options: [] };
const radioProps: RadioGroupProps = { label: "Choice", name: "choice", options: [] };
const switchProps: SwitchProps = { label: "Enabled", checked: false, onChange: () => undefined };
void [iconProps, selectProps, radioProps, switchProps];
const publicTypeContracts: unknown[] = [
  null as unknown as AccordionItem, null as unknown as AccordionProps,
  null as unknown as AlertDialogProps, null as unknown as AlertProps,
  null as unknown as AvatarGroupProps, null as unknown as AvatarGroupUser,
  null as unknown as AvatarProps, null as unknown as BadgeProps,
  null as unknown as BreadcrumbItem, null as unknown as BreadcrumbsProps,
  null as unknown as CardProps, null as unknown as CheckboxProps,
  null as unknown as ComboboxOption, null as unknown as ComboboxProps,
  null as unknown as CommandPaletteItem, null as unknown as CommandPaletteProps,
  null as unknown as DatePickerProps, null as unknown as DateRangePickerProps,
  null as unknown as DateRangeValue, null as unknown as DialogProps,
  null as unknown as DialogRole, null as unknown as DialogSize,
  null as unknown as DrawerPlacement, null as unknown as DrawerProps,
  null as unknown as DrawerSize, null as unknown as DropdownItem,
  null as unknown as DropdownMenuProps, null as unknown as EmptyStateProps,
  null as unknown as FeedbackTone, null as unknown as FieldBase,
  null as unknown as FileUploadProps, null as unknown as PaginationProps,
  null as unknown as ProgressProps, null as unknown as RadioOption,
  null as unknown as SearchInputProps, null as unknown as SelectOption,
  null as unknown as SeparatorProps, null as unknown as SkeletonProps,
  null as unknown as SkeletonTextProps, null as unknown as SliderProps,
  null as unknown as SpinnerProps, null as unknown as TabItem,
  null as unknown as TableColumn<{ name: string }>,
  null as unknown as TableProps<{ name: string }>, null as unknown as TabsProps,
  null as unknown as TimePickerProps, null as unknown as ToastProps,
  null as unknown as ToggleGroupOption, null as unknown as ToggleGroupProps,
  null as unknown as TooltipProps, null as unknown as InputProps,
  null as unknown as TextareaProps, null as unknown as MultiSelectOption,
  null as unknown as MultiSelectProps,
];
void publicTypeContracts;

function ConsumerApp() {
  const [enabled, setEnabled] = React.useState(false);
  const companyNameRef = React.useRef<HTMLInputElement>(null);
  return (
    <ThemeProvider defaultAppearance="light" defaultBrand="ocean" persist={false}>
      <main className="mx-auto grid min-h-screen max-w-2xl content-center gap-6 p-8">
        <div className="space-y-2">
          <Badge tone="success">Package installed</Badge>
          <h1 className="text-2xl font-semibold text-foreground">Independent consumer app</h1>
          <p className="text-sm text-foreground-secondary">
            This app imports the built package, public component types and compiled styles.
          </p>
        </div>
        <Card className="grid gap-4">
          <Input ref={companyNameRef} label="Company name" placeholder="Enter a company name" helperText="Registered name" />
          <Textarea label="Company description" helperText="Optional" />
          <Checkbox label="Accept terms" description="Required for registration" required />
          <RadioGroup label="Account type" name="accountType" required helperText="Choose one" options={[{ label: "Business", value: "business" }, { label: "Individual", value: "individual" }]} />
          <Switch label="Notifications" description="Enable notifications" checked={enabled} onChange={setEnabled} />
          <AuthenticationTemplate variant="sign-in" title="Sign in" fields={authFields} submitLabel="Continue" onSubmit={() => undefined} />
          <DataTable rows={demoRecords} columns={demoColumns} getRowKey={(row) => row.id} getSearchText={(row) => row.name} caption="Demo companies" pageSize={5} />
          <SearchableDirectory items={demoRecords} getKey={(row) => row.id} getSearchText={(row) => row.name} renderItem={(row) => <p className="py-2">{row.name}</p>} />
          <BulkSelectionList items={demoRecords} getKey={(row) => row.id} actions={[{ id: "archive", label: "Archive", onAction: () => undefined }]} renderItem={(row) => <p>{row.name}</p>} />
          <ProductCatalogue products={demoRecords} getKey={(row) => row.id} getName={(row) => row.name} getSearchText={(row) => row.name} getCategory={(row) => row.category} renderProduct={(row) => <p>{row.name}</p>} onAddToCart={() => undefined} />
          <ListDetail items={demoRecords} getKey={(row) => row.id} getSearchText={(row) => row.name} renderListItem={(row) => <p className="text-sm font-medium">{row.name}</p>} renderDetail={(row) => <div><h3 className="font-semibold">{row.name}</h3><p className="text-sm">{row.category} · {row.amount}</p></div>} />
          <MultiStepForm steps={[{ id: "details", title: "Details", content: <p>Enter your details.</p> }, { id: "review", title: "Review", content: <p>Review before submitting.</p> }]} onComplete={() => undefined} />
          <NotificationInbox items={[{ id: "n1", title: "New company registered", unread: true, timestamp: "Just now" }]} onMarkRead={() => undefined} onMarkAllRead={() => undefined} />
          <ApprovalWorkflowCard request={demoRecords[0]} title="Review company" status="Pending" summary="Consumer-owned approval example." decisions={approvalDecisions} onDecision={() => undefined} />
          <div className="flex flex-wrap gap-2">
            <Button>Primary action</Button>
            <Button {...buttonProps}>Secondary action</Button>
          </div>
        </Card>
      </main>
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ConsumerApp />
  </React.StrictMode>,
);
