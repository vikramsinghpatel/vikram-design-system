import { useParams, Navigate, NavLink } from "react-router-dom";
import { ArrowLeft, Code2, Info } from "lucide-react";
import { Badge } from "../../components/ui";
import { ComponentPlayground } from "../../components/playground/ComponentPlayground";
import { componentGroups } from "../../config/navigation";
import { getComponentSource } from "../../lib/sourceCatalog";
import { SourceCodePanel } from "../../components/playground/SourceCodePanel";

export const componentDocs: Record<string, { title: string; description: string; since: string; code: string; guidance: string[] }> = {
  button: { title: "Button", description: "Triggers an action or submits a decision. Use clear, action-oriented labels and reserve the primary style for the most important action.", since: "0.1.0", code: `<div className="flex flex-wrap items-center gap-2"><Button>Continue</Button><Button variant="secondary">Secondary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Quiet action</Button><Button variant="destructive">Delete</Button><Button variant="link">Learn more</Button></div>`, guidance: ["Use one primary action per focused region. Use the six visual variants to establish action hierarchy: primary, secondary, outline, ghost, destructive and link.", "Use labels that describe the outcome, not the control.", "Disable actions only when the reason is clear to the user."] },
  "command-palette": { title: "Command palette", description: "Opens a searchable, keyboard-driven command surface for navigating pages and invoking actions.", since: "0.7.0", code: `<CommandPalette items={[{label:"Overview",group:"Pages"},{label:"Button",group:"Components"},{label:"Admin dashboard",group:"Templates"}]} onSelect={() => {}} />`, guidance: ["Use for fast navigation or a concise set of contextual commands; do not turn it into a second primary navigation.", "Support the platform shortcut (⌘K or Ctrl K), arrow-key navigation, Enter to select and Escape to close.", "Keep results searchable, grouped and labelled with clear destinations or outcomes."] },
  "icon-button": { title: "Icon button", description: "A compact action button for familiar icon-only actions, with a required accessible label and a matching tooltip by default.", since: "0.6.0", code: `<div className="flex items-center gap-2"><IconButton label="Add item" variant="primary"><Plus aria-hidden="true" /></IconButton><IconButton label="Edit item" variant="outline"><Pencil aria-hidden="true" /></IconButton><IconButton label="More actions" variant="ghost"><MoreHorizontal aria-hidden="true" /></IconButton></div>`, guidance: ["Use only for universally recognisable actions; otherwise prefer a visible text label.", "Always provide a concise accessible label that describes the action, not the icon.", "Use a tooltip to clarify an icon when its meaning may not be immediately obvious."] },
  input: { title: "Input", description: "Collects a single-line value with a visible label and optional helper or error message.", since: "0.1.0", code: `<div className="max-w-sm space-y-4"><Input label="Full name" placeholder="Enter full name" /><Input label="Work email" type="email" placeholder="name@company.com" helperText="Use your company email address." /></div>`, guidance: ["Always provide a visible label.", "Use helper text for format or context.", "Show validation close to the field."] },
  textarea: { title: "Textarea", description: "Collects longer, multi-line text while preserving the same field-label and validation conventions.", since: "0.1.0", code: `<div className="max-w-sm"><Textarea label="Description" placeholder="Add a short description…" rows={4} helperText="Keep it concise and useful." /></div>`, guidance: ["Use for open-ended or multi-line input.", "Set a useful initial height.", "Do not rely on placeholder text as the label."] },
  select: { title: "Select", description: "Lets users choose one option from a predefined list.", since: "0.1.0", code: `<form className="max-w-sm space-y-3" onSubmit={(event) => event.preventDefault()}><Select label="Account status" name="status" required options={[{label:"Unavailable",value:"unavailable",disabled:true},{label:"Active",value:"active"},{label:"Pending",value:"pending"}]} /><Button type="submit">Submit</Button></form>`, guidance: ["Use concise, mutually exclusive options.", "Order options in a predictable way.", "Prefer another control when users need to select many values."] },
  combobox: { title: "Combobox", description: "Searches a predefined option set and commits one selected value, with keyboard navigation and form support.", since: "0.5.0", code: `<form className="max-w-sm space-y-3" onSubmit={(event) => event.preventDefault()}><Combobox label="Country" name="country" options={[{label:"India",value:"in"},{label:"Japan",value:"jp",disabled:true},{label:"United Kingdom",value:"uk"},{label:"United States",value:"us"}]} placeholder="Search countries…" clearable required helperText="Type to filter, then choose one result." /><Button type="reset" variant="outline">Reset selection</Button></form>`, guidance: ["Use when a single choice comes from a long or searchable option set.", "Use Select for short lists that do not need search.", "Arrow keys skip disabled results; Home and End move to the first and last enabled result.", "Escape restores the committed value without moving focus; Tab closes the results and continues normal focus order.", "A native form reset restores the defaultValue."] },
  "multi-select": { title: "Multi-select", description: "Lets users search and select multiple values from a list, with removable selections and a form-friendly value API.", since: "0.3.0", code: `<form className="max-w-sm space-y-3" onSubmit={(event) => event.preventDefault()}><MultiSelect label="Product categories" name="categories" options={[{label:"Electronics",value:"electronics"},{label:"Home & kitchen",value:"home"},{label:"Fashion",value:"fashion"},{label:"Books",value:"books",disabled:true}]} defaultValue={["electronics"]} helperText="Choose all categories that apply." /><Button type="reset" variant="outline">Reset selection</Button></form>`, guidance: ["Use when users can choose more than one value from a known option set.", "Use Select for a single choice and checkboxes for short, visible option lists.", "Arrow keys, Home and End navigate enabled results; Enter toggles the active result.", "Escape closes and returns focus to the trigger; Done also closes and restores focus.", "Disabled options and options beyond maxSelected cannot be selected.", "A native form reset restores the defaultValue."] },
  checkbox: { title: "Checkbox", description: "Represents an independent option that can be selected or cleared.", since: "0.1.0", code: `<div className="space-y-3"><Checkbox label="Send product updates" defaultChecked description="Receive important product announcements." /><Checkbox label="Include usage reports" description="A monthly summary of account activity." /></div>`, guidance: ["Use for independent choices.", "Use radio buttons when only one option is allowed.", "Make the clickable label comfortably large."] },
  "radio-group": { title: "Radio group", description: "Presents mutually exclusive options where exactly one choice is expected.", since: "0.1.0", code: `<RadioGroup label="Billing cycle" name="billing" defaultValue="monthly" options={[{label:"Monthly",value:"monthly"},{label:"Yearly",value:"yearly"}]} />`, guidance: ["Use when only one option can be selected.", "Keep option labels short and scannable.", "Set a sensible default only when it is genuinely expected."] },
  "date-picker": { title: "Date picker", description: "Selects a calendar date with direct month and year navigation, keyboard support and optional date bounds.", since: "0.2.0", code: `<form className="max-w-sm space-y-3" onSubmit={(event) => event.preventDefault()}><DatePicker label="Start date" name="startDate" defaultValue="2026-12-23" min="2026-12-23" max="2026-12-24" helperText="Choose the first day of the reporting period." required /><Button type="reset" variant="outline">Reset selection</Button></form>`, guidance: ["Use for a single calendar date rather than a date-time value.", "Use the month and year selectors for quick navigation across long date ranges.", "Arrow keys navigate the calendar within available date bounds; PageUp/PageDown change month.", "Escape returns focus to the trigger; Tab closes the calendar and continues normal focus order.", "A native form reset restores the defaultValue."] },
  "date-range-picker": { title: "Date range picker", description: "Collects a start and end date, keeping the end date on or after the start date.", since: "0.9.0", code: `<form className="max-w-2xl space-y-3" onSubmit={(event) => event.preventDefault()}><DateRangePicker label="Reporting period" name="period" defaultValue={{start:"2026-12-01",end:"2026-12-24"}} helperText="Choose the inclusive reporting period." required /><Button type="reset" variant="outline">Reset selection</Button></form>`, guidance: ["Use for report periods, analytics filters and date-bounded searches.", "The end date cannot be earlier than the start date.", "Use separate DatePicker controls when the two dates have different business meanings.", "A native form reset restores both default dates; named values submit as period[start] and period[end]."] },
  "time-picker": { title: "Time picker", description: "Collects a time of day using the browser native time control, with controlled values and optional bounds.", since: "0.10.0", code: `<form className="max-w-sm space-y-3" onSubmit={(event) => event.preventDefault()}><TimePicker label="Appointment time" name="appointmentTime" defaultValue="09:30" min="08:00" max="18:00" step={900} helperText="Appointments are available every 15 minutes, from 8 AM to 6 PM." required /><Button type="reset" variant="outline">Reset selection</Button></form>`, guidance: ["Use for a time of day, not a date-time or elapsed duration.", "Set min, max and step to communicate valid appointment windows.", "Native time controls follow the browser and operating-system locale; values use the standard HH:mm form.", "A native form reset restores the defaultValue."] },
  slider: { title: "Slider", description: "Lets users select a numeric value within a bounded range.", since: "0.2.0", code: `<div className="max-w-sm"><Slider label="Volume" defaultValue={68} /></div>`, guidance: ["Show the current value when precision matters.", "Use a numeric input alongside the slider for exact values.", "Keep the range and step size meaningful."] },
  "search-input": { title: "Search input", description: "Provides a consistent search field with a leading search affordance.", since: "0.2.0", code: `<div className="max-w-sm"><SearchInput defaultValue="" placeholder="Search products…" /></div>`, guidance: ["Use a concise search hint.", "Preserve the query when users return from a result.", "Provide a clear empty and no-results state."] },
  "file-upload": { title: "File upload", description: "Lets users select one or more files and communicates accepted formats.", since: "0.2.0", code: `<div className="max-w-sm"><FileUpload label="Choose files to upload" accept=".pdf,.png,.jpg" multiple helperText="PDF or image · Up to 10 MB" onFilesChange={() => {}} /></div>`, guidance: ["Explain accepted file types and size limits.", "Show upload progress and validation errors in the consuming workflow.", "Support keyboard access and clear selected-file feedback."] },
  "toggle-group": { title: "Toggle group", description: "Presents a small set of mutually exclusive view or mode choices.", since: "0.2.0", code: `<ToggleGroup label="View" defaultValue="list" options={[{label:"List",value:"list"},{label:"Grid",value:"grid"}]} />`, guidance: ["Use for compact, peer choices such as view modes.", "Keep the number of options small.", "Use tabs when each choice changes a content panel."] },
  switch: { title: "Switch", description: "Turns a setting on or off and communicates an immediate state change.", since: "0.1.0", code: `<div className="max-w-sm"><Switch checked={true} onChange={() => {}} label="Enable notifications" description="Receive updates about important activity." /></div>`, guidance: ["Use for settings that take effect immediately.", "Describe what is enabled, not the action to toggle.", "Use a checkbox for form submission preferences."] },
  badge: { title: "Badge", description: "Displays a compact label for status, category or metadata.", since: "0.1.0", code: `<div className="flex flex-wrap gap-2"><Badge>Draft</Badge><Badge tone="success">Active</Badge><Badge tone="warning">Pending</Badge><Badge tone="danger">Blocked</Badge></div>`, guidance: ["Keep badge text short.", "Do not communicate status using color alone.", "Avoid using badges as decorative tags."] },
  alert: { title: "Alert", description: "Communicates important feedback or a change in system state within the current context.", since: "0.1.0", code: `<div className="max-w-lg space-y-3"><Alert tone="success" title="Changes saved">Your settings have been updated.</Alert><Alert tone="warning" title="Action required">Review the highlighted fields before continuing.</Alert></div>`, guidance: ["Use the right severity for the message.", "Explain what happened and what the user can do.", "Avoid stacking multiple alerts for the same event."] },
  tooltip: { title: "Tooltip", description: "Provides brief supplementary information on hover or keyboard focus.", since: "0.1.0", code: `<Tooltip content="More information about this setting"><Button variant="outline">Hover or focus me</Button></Tooltip>`, guidance: ["Keep content brief and supplementary.", "Never put essential instructions only in a tooltip.", "Ensure keyboard focus can reveal the tooltip."] },
  avatar: { title: "Avatar", description: "Represents a person or entity with an image or generated initials.", since: "0.1.0", code: `<div className="flex items-center gap-3"><Avatar name="Aarav Sharma" size="sm" /><Avatar name="Priya Mehta" size="md" /><Avatar name="Vikram Singh" size="lg" /></div>`, guidance: ["Provide a meaningful accessible name.", "Use consistent sizing within a context.", "Use initials when no image is available."] },
  "avatar-group": { title: "Avatar group", description: "Displays a compact set of people with overlapping avatars and an accessible overflow count.", since: "0.8.0", code: `<div className="space-y-4"><AvatarGroup label="Project team" users={[{name:"Aarav Sharma"},{name:"Priya Mehta"},{name:"Vikram Singh"},{name:"Sara Khan"},{name:"Dev Patel"}]} /><AvatarGroup label="Design team" size="sm" max={3} users={[{name:"Aarav Sharma"},{name:"Priya Mehta"},{name:"Vikram Singh"}]} /></div>`, guidance: ["Use for small, related groups such as assignees or project members.", "Set max to keep dense interfaces readable; the remaining count communicates hidden members.", "Provide a meaningful group label and meaningful names for every avatar."] },
  toast: { title: "Toast", description: "Shows brief, temporary feedback after an action without interrupting the current workflow.", since: "0.1.0", code: `<div className="max-w-sm"><Toast title="Changes saved" message="Your profile has been updated." tone="success" /></div>`, guidance: ["Use for non-blocking feedback.", "Keep the message short and specific.", "Do not use a toast for critical errors that need action."] },
  skeleton: { title: "Skeleton", description: "Reserves layout space and communicates that content is loading.", since: "0.1.0", code: `<div className="max-w-sm space-y-3"><Skeleton className="h-4 w-1/3" /><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-4/5" /><Skeleton className="h-24 w-full rounded-lg" /></div>`, guidance: ["Match the shape of the content being loaded.", "Preserve layout dimensions to reduce shift.", "Do not use skeletons for very short operations."] },
  tabs: { title: "Tabs", description: "Organizes related content into peer views while keeping one panel visible at a time.", since: "0.1.0", code: `<TabsDemo />`, guidance: ["Use for closely related peer content.", "Keep tab labels short and provide one selected tab.", "Arrow keys move between enabled tabs; Home and End move to the first and last enabled tabs.", "Do not use tabs to hide critical sequential steps."] },
  accordion: { title: "Accordion", description: "Shows and hides related content sections to reduce the initial visual footprint.", since: "0.1.0", code: `<Accordion items={[{title:"What is included?",content:"A shared set of accessible components and patterns."},{title:"How do updates work?",content:"Changes are versioned and documented."}]} />`, guidance: ["Use clear, descriptive section headings.", "Avoid nesting accordions.", "Keep important content visible by default when possible."] },
  breadcrumbs: { title: "Breadcrumbs", description: "Shows the current page location within a navigational hierarchy.", since: "0.1.0", code: `<Breadcrumbs items={[{label:"Products",href:"/"},{label:"Catalog",href:"/catalog"},{label:"Details"}]} />`, guidance: ["Show parent levels, not the full URL.", "Make navigable ancestors actual links.", "Do not replace primary navigation with breadcrumbs."] },
  pagination: { title: "Pagination", description: "Moves through a large collection split into discrete pages.", since: "0.1.0", code: `<Pagination page={2} totalPages={8} onChange={() => {}} />`, guidance: ["Show the current page clearly.", "Keep page changes predictable.", "Preserve search and filter state while paging."] },
  drawer: { title: "Drawer / sheet", description: "Presents supporting content in a side panel on larger screens and a full-width bottom sheet on mobile.", since: "0.4.0", code: `<DrawerDemo />`, guidance: ["Use for secondary tasks or supporting content that should preserve page context.", "Keep the panel focused and provide a clear close path.", "Use a dialog for short decisions and a drawer for broader contextual content."] },
  "alert-dialog": { title: "Alert dialog", description: "Requests confirmation for an important or potentially destructive action before it proceeds.", since: "0.3.0", code: `<AlertDialogDemo />`, guidance: ["Use for consequential actions that need an explicit decision.", "Explain the consequence in plain language.", "Make the safe action easy to identify and avoid using it for routine confirmations."] },
  dialog: { title: "Dialog", description: "Creates a focused modal interaction for a decision or short task that requires attention.", since: "0.1.0", code: `<DialogDemo />`, guidance: ["Use only when the task needs focused attention.", "Provide a clear title and close path.", "Keep the task short and preserve context."] },
  "dropdown-menu": { title: "Dropdown menu", description: "Groups a short list of related actions behind a trigger.", since: "0.1.0", code: `<DropdownMenu label="Actions" items={[{label:"Edit details"},{label:"Duplicate"},{label:"Unavailable",disabled:true},{label:"Delete",destructive:true}]} />`, guidance: ["Keep the list focused on related actions.", "Use clear verbs for action labels.", "Do not hide primary actions in a menu."] },
  card: { title: "Card", description: "Groups related content into a distinct surface with consistent spacing and hierarchy.", since: "0.1.0", code: `<div className="max-w-sm"><Card padding="md"><p className="text-sm font-semibold">Workspace overview</p><p className="mt-2 text-sm text-foreground-secondary">A shared place for your team to manage work.</p></Card></div>`, guidance: ["Group content by a clear relationship.", "Use consistent padding and hierarchy.", "Avoid cards inside cards without a strong reason."] },
  separator: { title: "Separator", description: "Visually separates related content without introducing a new container.", since: "0.1.0", code: `<div className="max-w-sm space-y-4"><p className="text-sm">Account details</p><Separator /><p className="text-sm">Security preferences</p></div>`, guidance: ["Use sparingly to clarify grouping.", "Do not use as decoration.", "Maintain sufficient contrast in dense layouts."] },
  "empty-state": { title: "Empty state", description: "Explains why a content area has no data and guides users toward a useful next step.", since: "0.1.0", code: `<EmptyState icon="inventory_2" title="No products yet" description="Add your first product to start building your catalogue." action={<Button size="sm">Add product</Button>} />`, guidance: ["Explain why the area is empty.", "Offer a relevant next action when possible.", "Avoid blaming the user or using vague language."] },
  spinner: { title: "Spinner", description: "Indicates an ongoing operation when its duration is short and cannot be measured.", since: "0.1.0", code: `<div className="flex items-center gap-4"><Spinner size="sm" /><Spinner /><Spinner size="lg" /></div>`, guidance: ["Use for short, indeterminate operations.", "Provide an accessible loading label.", "Prefer skeletons for page-level content loading."] },
  progress: { title: "Progress", description: "Communicates measurable completion for a task with a known total.", since: "0.1.0", code: `<div className="max-w-sm space-y-4"><Progress value={68} label="Uploading files" /><Progress value={100} label="Setup complete" /></div>`, guidance: ["Use when progress can be measured.", "Show the task name and useful progress context.", "Do not imply precision when the estimate is uncertain."] },
  table: { title: "Table", description: "Presents structured data in rows and columns with clear relationships between values.", since: "0.1.0", code: `<Table columns={[{key:"name",label:"Component"},{key:"status",label:"Status"}]} rows={[{name:"Button",status:"Ready"},{name:"Input",status:"Ready"}]} />`, guidance: ["Use clear column headings.", "Keep each row focused on one record.", "Provide a responsive strategy for narrow screens."] },
};

export function ComponentLibraryPage() {
  const { componentId = "button" } = useParams();
  const item = componentDocs[componentId];
  if (!item) return <Navigate to="/components/button" replace />;

  const group = componentGroups.find((entry) => entry.items.some((component) => component.id === componentId));
  const source = getComponentSource(componentId);
  const componentIndex = group?.items.findIndex((component) => component.id === componentId) ?? -1;
  const previous = componentIndex > 0 ? group?.items[componentIndex - 1] : undefined;
  const next = group && componentIndex >= 0 ? group.items[componentIndex + 1] : undefined;

  return (
    <article className="space-y-9">
      <header id="component-overview" className="scroll-mt-24 space-y-5">
        <NavLink to="/components" className="inline-flex items-center gap-2 text-sm font-medium text-foreground-secondary transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
          <ArrowLeft aria-hidden="true" size={16} /> Components
        </NavLink>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-foreground-tertiary">
              <span>{group?.label ?? "Components"}</span>
              <span aria-hidden="true">·</span>
              <span>Added in {item.since}</span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{item.title}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-foreground-secondary">{item.description}</p>
          </div>
          <Badge tone={source ? "success" : "warning"}>{source ? "Source available" : "Preview only"}</Badge>
        </div>
        <nav aria-label="Component page sections" className="flex flex-wrap gap-1 border-b border-border pt-2">
          {[
            { label: "Preview", href: "#interactive-example" },
            { label: "Usage", href: "#usage-guidance" },
            ...(source ? [{ label: "Source code", href: "#implementation-notes" }] : []),
          ].map((section) => (
            <a key={section.href} href={section.href} className="rounded-t-lg border-b-2 border-transparent px-3 py-2.5 text-sm font-medium text-foreground-secondary transition-colors hover:border-foreground-tertiary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
              {section.label}
            </a>
          ))}
        </nav>
      </header>

      <section id="interactive-example" className="scroll-mt-24 space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Try it out</h2>
            <p className="mt-1 text-sm text-foreground-secondary">Interact with the example, then open the editor to experiment with the markup.</p>
          </div>
          <span className="text-xs text-foreground-tertiary">Live example</span>
        </div>
        <ComponentPlayground key={componentId} code={item.code} />
      </section>

      <section id="usage-guidance" className="scroll-mt-24 space-y-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">When and how to use it</h2>
          <p className="mt-1 text-sm text-foreground-secondary">Practical guidance for consistent product experiences.</p>
        </div>
        <div className="divide-y divide-border rounded-xl border border-border bg-surface">
          {item.guidance.map((tip, index) => (
            <div key={tip} className="flex gap-4 px-4 py-4 sm:px-5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-muted text-xs font-semibold tabular-nums text-foreground-secondary">{index + 1}</span>
              <p className="pt-1 text-sm leading-6 text-foreground-secondary">{tip}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-3 rounded-xl border border-border bg-surface-muted/50 p-4 sm:p-5">
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-foreground-secondary" />
          <div>
            <h3 className="text-sm font-semibold">Accessibility in context</h3>
            <p className="mt-1 text-sm leading-6 text-foreground-secondary">Use semantic HTML, an accessible name, visible keyboard focus and predictable keyboard behaviour. Verify contrast and assistive-technology output in the consuming product. Accessibility also depends on the content and configuration supplied by that product.</p>
          </div>
        </div>
      </section>

      {source && (
        <section id="implementation-notes" className="scroll-mt-24 space-y-3">
          <div>
            <div className="flex items-center gap-2">
              <Code2 aria-hidden="true" size={18} className="text-foreground-secondary" />
              <h2 className="text-xl font-semibold tracking-tight">Use in your project</h2>
            </div>
            <p className="mt-1 text-sm leading-6 text-foreground-secondary">Copy the source into your codebase and resolve the local imports. The exported TypeScript props define the component API.</p>
          </div>
          <SourceCodePanel title={item.title + " source"} filename={source.path} source={source.content} />
        </section>
      )}

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        {previous ? (
          <NavLink to={`/components/${previous.id}`} className="group min-w-0 rounded-lg px-2 py-2 text-sm text-foreground-secondary hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
            <span className="mb-1 block text-xs text-foreground-tertiary">Previous</span>
            <span className="flex items-center gap-2"><ArrowLeft aria-hidden="true" size={14} />{previous.label}</span>
          </NavLink>
        ) : <span />}
        {next ? (
          <NavLink to={`/components/${next.id}`} className="group min-w-0 rounded-lg px-2 py-2 text-right text-sm text-foreground-secondary hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
            <span className="mb-1 block text-xs text-foreground-tertiary">Next</span>
            <span className="flex items-center justify-end gap-2">{next.label}<span aria-hidden="true">→</span></span>
          </NavLink>
        ) : <NavLink to="/components" className="text-sm font-medium text-primary hover:underline">Browse all components</NavLink>}
      </footer>
    </article>
  );
}
