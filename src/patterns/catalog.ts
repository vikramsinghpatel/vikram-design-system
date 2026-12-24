export type PatternDefinition = {
  id: string;
  label: string;
  group: string;
  purpose: string;
  boundary: string;
};

export const patternDefinitions = [
  { id: "dashboard-overview", label: "Dashboard overview", group: "Core product", purpose: "Summarise operational health and surface the next useful actions.", boundary: "Not a generic analytics report builder." },
  { id: "searchable-directory", label: "Searchable directory", group: "Core product", purpose: "Find and filter records in a collection.", boundary: "Does not administer member access." },
  { id: "data-table-toolbar", label: "Data table with toolbar", group: "Core product", purpose: "Inspect, sort, filter and paginate tabular records.", boundary: "Bulk selection and guarded actions are a separate workflow." },
  { id: "list-detail", label: "List–detail", group: "Core product", purpose: "Keep a selected record's context beside a navigable collection.", boundary: "Not a generic directory without a detail pane." },
  { id: "bulk-actions", label: "Bulk actions", group: "Core product", purpose: "Apply one guarded operation to a selected record set.", boundary: "Does not own table search, sorting or pagination." },
  { id: "import-export", label: "Import / export", group: "Core product", purpose: "Map and validate structured external data before import or export.", boundary: "Not a generic file upload queue." },
  { id: "form-validation", label: "Create / edit form", group: "Core product", purpose: "Capture and validate one business record.", boundary: "Not a complete settings page shell." },
  { id: "empty-state-recovery", label: "Empty state & recovery", group: "Core product", purpose: "Help a user recover from a genuinely empty context.", boundary: "Not a generic error page." },
  { id: "kanban-board", label: "Kanban board", group: "Collaboration", purpose: "Move work between visual workflow stages.", boundary: "Not a generic task list." },
  { id: "preference-controls", label: "Preference controls", group: "Account & team", purpose: "Change a focused group of personal preferences.", boundary: "Not the settings navigation or page shell." },
  { id: "invite-team", label: "Invite team members", group: "Account & team", purpose: "Create, track and revoke pending invitations.", boundary: "Does not administer existing members." },
  { id: "notification-center", label: "Notification center", group: "Account & team", purpose: "Review actionable unread notifications.", boundary: "Not a passive event timeline." },
  { id: "onboarding-checklist", label: "Onboarding checklist", group: "Account & team", purpose: "Guide a new user through setup milestones.", boundary: "Not a generic task-management board." },
  { id: "role-permissions", label: "Role & permission management", group: "Account & team", purpose: "Define role capabilities and protect system roles.", boundary: "Does not manage individual member lifecycle." },
  { id: "settings-layout", label: "Settings layout", group: "Account & team", purpose: "Provide settings navigation, draft changes and save/cancel behaviour.", boundary: "Not the individual preference controls themselves." },
  { id: "user-management", label: "User management", group: "Account & team", purpose: "Search existing members, change assigned roles and suspend/reactivate access.", boundary: "Does not create invitations." },
  { id: "workspace-switcher", label: "Workspace switcher", group: "Account & team", purpose: "Change the active workspace context.", boundary: "Not workspace administration." },
  { id: "session-management", label: "Session management", group: "Account & team", purpose: "Inspect and revoke active authenticated sessions.", boundary: "Not an audit history." },
  { id: "api-key-management", label: "API key management", group: "Account & team", purpose: "Create, label and revoke machine credentials.", boundary: "Not third-party OAuth connections." },
  { id: "checkout-flow", label: "Multi-step checkout", group: "Operations", purpose: "Collect and confirm a customer's order and payment details.", boundary: "Not an internal approval process." },
  { id: "support-inbox", label: "Support inbox", group: "Operations", purpose: "Triage and respond to customer support cases.", boundary: "Not customer self-service article discovery." },
  { id: "approval-workflow", label: "Approval workflow", group: "Operations", purpose: "Review a submitted request and record a decision.", boundary: "Not a generic multi-step customer checkout." },
  { id: "file-upload", label: "File upload workflow", group: "Operations", purpose: "Queue, inspect and remove uploaded files.", boundary: "CSV mapping and validation belong to Import / export." },
  { id: "activity-feed", label: "Activity feed", group: "Operations", purpose: "Present a human-readable timeline of relevant product events.", boundary: "Not a compliance-grade audit trail." },
  { id: "audit-log", label: "Audit log", group: "Operations", purpose: "Search attributable, security-relevant workspace events.", boundary: "Not a general activity feed or webhook delivery log." },
  { id: "webhook-delivery", label: "Webhook delivery log", group: "Operations", purpose: "Inspect endpoint delivery attempts and retry failures.", boundary: "Not an audit trail of user actions." },
  { id: "integration-connections", label: "Integration connections", group: "Operations", purpose: "Connect/disconnect third-party services and show connection state.", boundary: "API key lifecycle is separate." },
  { id: "privacy-requests", label: "Privacy requests", group: "Operations", purpose: "Submit and track data-subject requests.", boundary: "Not a generic support ticket." },
  { id: "product-catalogue", label: "Product catalogue", group: "Commerce", purpose: "Discover purchasable products by category and search.", boundary: "Not a generic record directory." },
  { id: "help-center", label: "Help center discovery", group: "Support", purpose: "Find self-service help topics and articles.", boundary: "Not the support-agent inbox." },
  { id: "pricing-comparison", label: "Pricing comparison", group: "Commercial", purpose: "Compare commercial plans and included capabilities.", boundary: "Does not manage an active subscription or invoice." },
  { id: "billing-invoices", label: "Billing & invoices", group: "Commercial", purpose: "Review billing history, payment methods and invoices.", boundary: "Does not compare prospective plan tiers." },
  { id: "usage-limits", label: "Usage & limits", group: "Commercial", purpose: "Monitor consumption against quotas and reset periods.", boundary: "Does not own plan pricing." },
  { id: "marketing-hero", label: "Marketing hero", group: "Marketing", purpose: "Introduce a product promise and one clear next step.", boundary: "A composable website section, not a complete page template." },
  { id: "product-hero-split", label: "Product hero · split", group: "Marketing", purpose: "Pair product messaging with a contextual interface preview.", boundary: "A composable website section, not a complete page template." },
  { id: "ecosystem-grid", label: "Product ecosystem", group: "Marketing", purpose: "Explain how a family of products works together.", boundary: "A composable website section, not a complete page template." },
  { id: "feature-story", label: "Feature story", group: "Marketing", purpose: "Tell the story of one meaningful product capability.", boundary: "A composable website section, not a complete page template." },
  { id: "capability-grid", label: "Capability grid", group: "Marketing", purpose: "Summarise platform-wide capabilities and outcomes.", boundary: "A composable website section, not a complete page template." },
  { id: "pricing-plans", label: "Pricing plans", group: "Marketing", purpose: "Compare plan fit, value and important differences.", boundary: "A composable website section, not a complete page template." },
  { id: "security-trust", label: "Security & trust", group: "Marketing", purpose: "Make safeguards and trust commitments easy to understand.", boundary: "A composable website section, not a complete page template." },
  { id: "logo-cloud", label: "Customer logo cloud", group: "Marketing", purpose: "Reinforce credibility with customer or partner identities.", boundary: "A composable website section, not a complete page template." },
  { id: "feature-grid", label: "Feature grid", group: "Marketing", purpose: "Present a set of concise product benefits.", boundary: "A composable website section, not a complete page template." },
  { id: "testimonial-section", label: "Testimonial section", group: "Marketing", purpose: "Add a customer quote with clear attribution.", boundary: "A composable website section, not a complete page template." },
  { id: "faq-section", label: "Frequently asked questions", group: "Marketing", purpose: "Answer common pre-purchase or adoption questions.", boundary: "A composable website section, not a complete page template." },
  { id: "cta-band", label: "Call-to-action band", group: "Marketing", purpose: "Create a focused conversion moment within a longer page.", boundary: "A composable website section, not a complete page template." },
  { id: "contact-form", label: "Contact form", group: "Marketing", purpose: "Collect an enquiry with a small, purposeful form.", boundary: "A composable website section, not a complete page template." },
  { id: "multi-column-footer", label: "Multi-column footer", group: "Marketing", purpose: "Provide grouped utility, legal and product destinations.", boundary: "A composable website section, not a complete page template." },
 ] as const satisfies readonly PatternDefinition[];

export type PatternId = (typeof patternDefinitions)[number]["id"];

const groupOrder = ["Core product", "Collaboration", "Account & team", "Operations", "Commerce", "Support", "Commercial", "Marketing"];

export const patternGroups: { label: string; items: { id: string; label: string }[] }[] = groupOrder.map((label) => ({
  label,
  items: patternDefinitions.filter((pattern) => pattern.group === label).map(({ id, label }) => ({ id, label })),
}));

export const patternItems = patternDefinitions.map(({ id, label }) => ({ id, label }));

export function getPatternDefinition(id: string) {
  return patternDefinitions.find((pattern) => pattern.id === id);
}
