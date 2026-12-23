export const primaryNavigation = [
  { label: "Overview", to: "/", icon: "space_dashboard", key: "overview" },
  { label: "Branding", to: "/branding", icon: "palette", key: "branding" },
  { label: "Foundations", to: "/foundations", icon: "tune", key: "foundations" },
  { label: "Design tokens", to: "/tokens", icon: "token", key: "tokens" },
  { label: "Components", to: "/components/button", icon: "widgets", key: "components" },
  { label: "Patterns", to: "/patterns", icon: "dashboard_customize", key: "patterns" },
  { label: "Guidelines", to: "/guidelines", icon: "menu_book", key: "guidelines" },
  { label: "Developer resources", to: "/developers", icon: "code", key: "developers" },
] as const;

export const componentGroups = [
  { label: "Actions", items: [{ id: "button", label: "Button" }, { id: "dropdown-menu", label: "Dropdown menu" }] },
  { label: "Forms", items: [{ id: "input", label: "Input" }, { id: "textarea", label: "Textarea" }, { id: "select", label: "Select" }, { id: "checkbox", label: "Checkbox" }, { id: "radio-group", label: "Radio group" }, { id: "switch", label: "Switch" }] },
  { label: "Feedback", items: [{ id: "badge", label: "Badge" }, { id: "alert", label: "Alert" }, { id: "toast", label: "Toast" }, { id: "tooltip", label: "Tooltip" }] },
  { label: "Data display", items: [{ id: "avatar", label: "Avatar" }, { id: "table", label: "Table" }, { id: "pagination", label: "Pagination" }] },
  { label: "Layout & navigation", items: [{ id: "card", label: "Card" }, { id: "separator", label: "Separator" }, { id: "tabs", label: "Tabs" }, { id: "accordion", label: "Accordion" }, { id: "breadcrumbs", label: "Breadcrumbs" }, { id: "empty-state", label: "Empty state" }] },
  { label: "Overlays", items: [{ id: "dialog", label: "Dialog" }] },
  { label: "Loading", items: [{ id: "skeleton", label: "Skeleton" }, { id: "spinner", label: "Spinner" }, { id: "progress", label: "Progress" }] },
] as const;
