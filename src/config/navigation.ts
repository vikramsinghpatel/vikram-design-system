export const primaryNavigation = [
  { label: "Get Started", to: "/", icon: "space_dashboard", key: "get-started" },
  { label: "Components", to: "/components/button", icon: "widgets", key: "components" },
  { label: "Patterns", to: "/patterns/searchable-directory", icon: "dashboard_customize", key: "patterns" },
  { label: "Templates", to: "/templates/admin-dashboard", icon: "web", key: "templates" },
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

export const patternGroups: { label: string; items: { id: string; label: string }[] }[] = [
  { label: "Core product", items: [
    { id: "dashboard-overview", label: "Dashboard overview" },
    { id: "searchable-directory", label: "Searchable directory" },
    { id: "data-table-toolbar", label: "Data table with toolbar" },
    { id: "list-detail", label: "List–detail" },
    { id: "bulk-actions", label: "Bulk actions" },
    { id: "import-export", label: "Import / export" },
    { id: "form-validation", label: "Create / edit form" },
    { id: "empty-state-recovery", label: "Empty state & recovery" },
  ] },
  { label: "Account & team", items: [
    { id: "preference-controls", label: "Preference controls" },
    { id: "invite-team", label: "Invite team members" },
    { id: "notification-center", label: "Notification center" },
    { id: "onboarding-checklist", label: "Onboarding checklist" },
    { id: "profile-summary", label: "Profile summary" },
    { id: "role-permissions", label: "Role & permission management" },
    { id: "settings-layout", label: "Settings layout" },
    { id: "user-management", label: "User management" },
    { id: "workspace-switcher", label: "Workspace switcher" },
    { id: "session-management", label: "Session management" },
    { id: "api-key-management", label: "API key management" },
  ] },
  { label: "Operations", items: [
    { id: "checkout-flow", label: "Multi-step checkout" },
    { id: "support-inbox", label: "Support inbox" },
    { id: "approval-workflow", label: "Approval workflow" },
    { id: "file-upload", label: "File upload workflow" },
    { id: "activity-feed", label: "Activity feed" },
    { id: "audit-log", label: "Audit log" },
    { id: "webhook-delivery", label: "Webhook delivery log" },
    { id: "integration-connections", label: "Integration connections" },
    { id: "privacy-requests", label: "Privacy requests" },
  ] },
  { label: "Website", items: [
    { id: "marketing-hero", label: "Marketing hero" },
    { id: "logo-cloud", label: "Customer logo cloud" },
    { id: "feature-grid", label: "Feature grid" },
    { id: "testimonial-section", label: "Testimonial section" },
    { id: "faq-section", label: "FAQ section" },
    { id: "cta-band", label: "Call-to-action band" },
    { id: "contact-form", label: "Contact form" },
    { id: "multi-column-footer", label: "Multi-column footer" },
  ] },
  { label: "Commercial", items: [
    { id: "pricing-comparison", label: "Pricing comparison" },
    { id: "billing-invoices", label: "Billing & invoices" },
    { id: "usage-limits", label: "Usage & limits" },
  ] },
];

export const patternItems: { id: string; label: string }[] = patternGroups.flatMap((group) => group.items);

export const templateGroups: { label: string; items: { id: string; label: string }[] }[] = [
  { label: "Application", items: [
    { id: "admin-dashboard", label: "Admin dashboard" },
    { id: "product-management", label: "Product management" },
    { id: "order-management", label: "Order management" },
    { id: "crm-contacts", label: "CRM contacts" },
    { id: "project-board", label: "Project management board" },
  ] },
  { label: "Website & commerce", items: [
    { id: "marketing-landing", label: "Marketing landing page" },
    { id: "pricing-page", label: "Pricing page" },
    { id: "ecommerce-storefront", label: "Ecommerce storefront" },
  ] },
  { label: "Account", items: [
    { id: "authentication", label: "Authentication" },
    { id: "login", label: "Email sign in" },
    { id: "mobile-login", label: "Mobile number sign in" },
    { id: "register", label: "Registration" },
    { id: "otp-verification", label: "OTP verification" },
    { id: "forgot-password", label: "Forgot password" },
    { id: "reset-password", label: "Reset password" },
    { id: "email-verification", label: "Email verification" },
    { id: "mfa-challenge", label: "MFA challenge" },
    { id: "invite-acceptance", label: "Invite acceptance" },
    { id: "account-settings", label: "Account settings" },
    { id: "customer-profile", label: "Customer profile" },
  ] },
  { label: "Support", items: [
    { id: "support-center", label: "Help center" },
  ] },
];