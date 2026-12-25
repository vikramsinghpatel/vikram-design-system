/**
 * Canonical project-family recipes for AI-assisted frontend assembly.
 * These profiles reference existing implementations; they do not duplicate UI.
 */
export const projectProfiles = [
  {
    id: "saas-admin",
    label: "SaaS admin workspace",
    description: "A multi-page workspace for teams, records, permissions and account settings.",
    startTemplate: "dashboard",
    routes: [
      { path: "/", label: "Overview", purpose: "Workspace health and key metrics", patterns: ["dashboard-overview", "activity-feed"] },
      { path: "/records", label: "Records", purpose: "Search, filter and inspect records", template: "records", patterns: ["data-table-toolbar", "list-detail", "bulk-actions"] },
      { path: "/records/new", label: "Create record", purpose: "Validate and create a record", patterns: ["form-validation", "file-upload"] },
      { path: "/team", label: "Team", purpose: "Manage members and access", patterns: ["user-management", "invite-team", "role-permissions"] },
      { path: "/settings", label: "Settings", purpose: "Manage workspace preferences", template: "settings", patterns: ["settings-layout", "preference-controls"] },
    ],
    requiredStates: ["loading", "empty", "error", "forbidden", "not-found"],
    integrationsOwnedByConsumer: ["routing", "authentication", "authorization", "API", "persistence"],
  },
  {
    id: "ecommerce-marketplace",
    label: "E-commerce / marketplace",
    description: "A public catalogue and checkout with an operational workspace for orders.",
    startTemplate: "portal",
    routes: [
      { path: "/catalogue", label: "Catalogue", purpose: "Discover and filter products", patterns: ["product-catalogue", "searchable-directory"] },
      { path: "/checkout", label: "Checkout", purpose: "Collect order and payment details", patterns: ["checkout-flow"] },
      { path: "/orders", label: "Orders", purpose: "Review orders and fulfilment activity", patterns: ["list-detail", "data-table-toolbar", "activity-feed"] },
      { path: "/billing", label: "Billing", purpose: "Review invoices and payment records", patterns: ["billing-invoices"] },
      { path: "/support", label: "Customer support", purpose: "Triage customer requests", patterns: ["support-inbox", "help-center"] },
    ],
    requiredStates: ["loading", "empty", "error", "not-found"],
    integrationsOwnedByConsumer: ["catalogue-data", "pricing", "cart-state", "payment-provider", "orders", "fulfilment"],
  },
  {
    id: "public-service-portal",
    label: "Public service portal",
    description: "A citizen or customer-facing portal for discovering services and submitting requests.",
    startTemplate: "portal",
    routes: [
      { path: "/", label: "Services", purpose: "Find available services", patterns: ["searchable-directory", "help-center"] },
      { path: "/services/:serviceId", label: "Service detail", purpose: "Explain eligibility and requirements", patterns: ["empty-state-recovery"] },
      { path: "/applications/new", label: "Application", purpose: "Capture and validate a submission", patterns: ["form-validation", "file-upload"] },
      { path: "/requests", label: "Request status", purpose: "Track submitted requests", patterns: ["list-detail", "activity-feed"] },
      { path: "/requests/:requestId/review", label: "Review", purpose: "Process a submitted request", patterns: ["approval-workflow"] },
    ],
    requiredStates: ["loading", "empty", "error", "forbidden", "not-found"],
    integrationsOwnedByConsumer: ["identity", "eligibility-rules", "submission-API", "document-storage", "notifications"],
  },
  {
    id: "marketing-site",
    label: "Marketing website",
    description: "A responsive public site assembled from canonical marketing sections.",
    startTemplate: null,
    routes: [
      { path: "/", label: "Home", purpose: "Explain the value proposition", patterns: ["marketing-hero", "feature-grid", "testimonial-section", "cta-band"] },
      { path: "/pricing", label: "Pricing", purpose: "Compare plans and conversion paths", patterns: ["pricing-plans", "faq-section", "cta-band"] },
      { path: "/contact", label: "Contact", purpose: "Capture qualified enquiries", patterns: ["contact-form"] },
    ],
    requiredStates: ["loading", "error", "not-found"],
    integrationsOwnedByConsumer: ["content", "CMS", "analytics", "lead-routing"],
  },
  {
    id: "internal-operations",
    label: "Internal operations",
    description: "A data-heavy tool for queues, approvals, auditability and integrations.",
    startTemplate: "dashboard",
    routes: [
      { path: "/", label: "Operations overview", purpose: "Monitor operational workload", patterns: ["dashboard-overview", "activity-feed"] },
      { path: "/queue", label: "Work queue", purpose: "Triage and assign work", patterns: ["data-table-toolbar", "bulk-actions", "kanban-board"] },
      { path: "/approvals", label: "Approvals", purpose: "Review and decide submitted work", patterns: ["approval-workflow"] },
      { path: "/audit", label: "Audit history", purpose: "Inspect attributable events", patterns: ["audit-log"] },
      { path: "/integrations", label: "Integrations", purpose: "Manage connected services and delivery", patterns: ["integration-connections", "webhook-delivery", "api-key-management"] },
    ],
    requiredStates: ["loading", "empty", "error", "forbidden", "not-found"],
    integrationsOwnedByConsumer: ["identity", "roles", "operational-API", "event-retention", "external-services"],
  },
] as const;

export type ProjectProfile = (typeof projectProfiles)[number];
export type ProjectProfileId = ProjectProfile["id"];
