export const primaryNavigation = [
  { label: "Get Started", to: "/", key: "get-started" },
  { label: "Components", to: "/components", key: "components" },
];

export const documentationNavigation = [
  { label: "Overview", to: "/", key: "overview" },
  { label: "Branding", to: "/branding", key: "branding" },
  { label: "Foundations", to: "/foundations", key: "foundations" },
  { label: "Design tokens", to: "/tokens", key: "tokens" },
  { label: "Guidelines", to: "/guidelines", key: "guidelines" },
  { label: "Developer resources", to: "/developers", key: "developers" },
] as const;

export const componentGroups = [
  { label: "Primitives", items: [{ id: "typography", label: "Typography" }] },
  { label: "Actions", items: [{ id: "context-menu", label: "Context menu" }, { id: "button-group", label: "Button group" }, { id: "button", label: "Button" }, { id: "floating-action-button", label: "Floating action button" }, { id: "chip", label: "Chip" }, { id: "icon-button", label: "Icon button" }, { id: "dropdown-menu", label: "Menu" }] },
  { label: "Forms", items: [{ id: "checkbox-group", label: "Checkbox group" }, { id: "date-time-picker", label: "Date & time picker" }, { id: "form-field", label: "Form field" }, { id: "number-input", label: "Number input" }, { id: "input", label: "Input" }, { id: "textarea", label: "Textarea" }, { id: "select", label: "Select" }, { id: "multi-select", label: "Multi-select" }, { id: "combobox", label: "Combobox" }, { id: "checkbox", label: "Checkbox" }, { id: "radio-group", label: "Radio group" }, { id: "switch", label: "Switch" }, { id: "date-picker", label: "Date picker" }, { id: "date-range-picker", label: "Date range picker" }, { id: "time-picker", label: "Time picker" }, { id: "slider", label: "Slider" }, { id: "search-input", label: "Search input" }, { id: "file-upload", label: "File upload" }, { id: "toggle-group", label: "Toggle group" }] },
  { label: "Feedback", items: [{ id: "callout", label: "Callout" }, { id: "badge", label: "Badge" }, { id: "alert", label: "Alert" }, { id: "tooltip", label: "Tooltip" }, { id: "snackbar", label: "Snackbar" }] },
  { label: "Data display", items: [{ id: "stat-card", label: "Stat card" }, { id: "avatar", label: "Avatar" }, { id: "avatar-group", label: "Avatar group" }, { id: "data-table", label: "Data table" }, { id: "table", label: "Table" }, { id: "list", label: "List" }, { id: "pagination", label: "Pagination" }] },
  { label: "Layout & navigation", items: [{ id: "dashboard-shell", label: "Dashboard shell" }, { id: "sidebar-nav", label: "Sidebar navigation" }, { id: "auth-shell", label: "Authentication shell" }, { id: "stepper", label: "Stepper" }, { id: "page-header", label: "Page header" }, { id: "filter-bar", label: "Filter bar" }, { id: "container", label: "Container" }, { id: "stack", label: "Stack" }, { id: "grid", label: "Grid" }, { id: "card", label: "Card" }, { id: "separator", label: "Separator" }, { id: "tabs", label: "Tabs" }, { id: "accordion", label: "Accordion" }, { id: "breadcrumbs", label: "Breadcrumbs" }, { id: "command-palette", label: "Command palette" }, { id: "empty-state", label: "Empty state" }] },
  { label: "Overlays", items: [{ id: "popover", label: "Popover" }, { id: "dialog", label: "Dialog" }, { id: "alert-dialog", label: "Alert dialog" }, { id: "drawer", label: "Drawer / sheet" }] },
  { label: "Loading", items: [{ id: "skeleton", label: "Skeleton" }, { id: "spinner", label: "Spinner" }, { id: "progress", label: "Progress" }] },
] as const;
