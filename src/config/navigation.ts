export const primaryNavigation = [
  { label: "Get Started", to: "/", icon: "space_dashboard", key: "get-started" },
  { label: "Components", to: "/components", icon: "widgets", key: "components" },
  { label: "Patterns", to: "/patterns/searchable-directory", icon: "dashboard_customize", key: "patterns" },
  { label: "Templates", to: "/templates/login", icon: "web", key: "templates" },
  { label: "Marketing sections", to: "/sections/marketing-hero", icon: "view_quilt", key: "sections" },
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
  { label: "Actions", items: [{ id: "button", label: "Button" }, { id: "icon-button", label: "Icon button" }, { id: "dropdown-menu", label: "Dropdown menu" }] },
  { label: "Forms", items: [{ id: "input", label: "Input" }, { id: "textarea", label: "Textarea" }, { id: "select", label: "Select" }, { id: "multi-select", label: "Multi-select" }, { id: "combobox", label: "Combobox" }, { id: "checkbox", label: "Checkbox" }, { id: "radio-group", label: "Radio group" }, { id: "switch", label: "Switch" }, { id: "date-picker", label: "Date picker" }, { id: "date-range-picker", label: "Date range picker" }, { id: "time-picker", label: "Time picker" }, { id: "slider", label: "Slider" }, { id: "search-input", label: "Search input" }, { id: "file-upload", label: "File upload" }, { id: "toggle-group", label: "Toggle group" }] },
  { label: "Feedback", items: [{ id: "badge", label: "Badge" }, { id: "alert", label: "Alert" }, { id: "toast", label: "Toast" }, { id: "tooltip", label: "Tooltip" }] },
  { label: "Data display", items: [{ id: "avatar", label: "Avatar" }, { id: "avatar-group", label: "Avatar group" }, { id: "table", label: "Table" }, { id: "pagination", label: "Pagination" }] },
  { label: "Layout & navigation", items: [{ id: "card", label: "Card" }, { id: "separator", label: "Separator" }, { id: "tabs", label: "Tabs" }, { id: "accordion", label: "Accordion" }, { id: "breadcrumbs", label: "Breadcrumbs" }, { id: "command-palette", label: "Command palette" }, { id: "empty-state", label: "Empty state" }] },
  { label: "Overlays", items: [{ id: "dialog", label: "Dialog" }, { id: "alert-dialog", label: "Alert dialog" }, { id: "drawer", label: "Drawer / sheet" }] },
  { label: "Loading", items: [{ id: "skeleton", label: "Skeleton" }, { id: "spinner", label: "Spinner" }, { id: "progress", label: "Progress" }] },
] as const;

export { patternGroups, patternItems } from "../patterns/catalog";

export const marketingSectionGroups: { label: string; items: { id: string; label: string }[] }[] = [
  { label: "Marketing sections", items: [
    { id: "marketing-hero", label: "Marketing hero" }, { id: "product-hero-split", label: "Product hero · split" }, { id: "ecosystem-grid", label: "Product ecosystem" }, { id: "feature-story", label: "Feature story" }, { id: "capability-grid", label: "Capability grid" }, { id: "pricing-plans", label: "Pricing plans" }, { id: "security-trust", label: "Security & trust" }, { id: "logo-cloud", label: "Customer logo cloud" },
    { id: "feature-grid", label: "Feature grid" }, { id: "testimonial-section", label: "Testimonial section" },
    { id: "faq-section", label: "Frequently asked questions" }, { id: "cta-band", label: "Call-to-action band" },
    { id: "contact-form", label: "Contact form" }, { id: "multi-column-footer", label: "Multi-column footer" },
  ] },
];

export const templateGroups: { label: string; items: { id: string; label: string }[] }[] = [
  { label: "Authentication", items: [
    { id: "login", label: "Email sign in" },
    { id: "register", label: "Registration" },
    { id: "otp-verification", label: "OTP verification" },
    { id: "forgot-password", label: "Forgot password" },
    { id: "reset-password", label: "Reset password" },
    { id: "email-verification", label: "Email verification" },
    { id: "mfa-challenge", label: "MFA challenge" },
    { id: "invite-acceptance", label: "Invite acceptance" },
  ] },
];
