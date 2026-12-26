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
      { path: "/", label: "Overview", purpose: "Workspace health and key metrics" },
      { path: "/records", label: "Records", purpose: "Search, filter and inspect records", template: "records" },
      { path: "/records/new", label: "Create record", purpose: "Validate and create a record" },
      { path: "/team", label: "Team", purpose: "Manage members and access" },
      { path: "/settings", label: "Settings", purpose: "Manage workspace preferences", template: "settings" },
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
      { path: "/catalogue", label: "Catalogue", purpose: "Discover and filter products" },
      { path: "/checkout", label: "Checkout", purpose: "Collect order and payment details" },
      { path: "/orders", label: "Orders", purpose: "Review orders and fulfilment activity" },
      { path: "/billing", label: "Billing", purpose: "Review invoices and payment records" },
      { path: "/support", label: "Customer support", purpose: "Triage customer requests" },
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
      { path: "/", label: "Services", purpose: "Find available services" },
      { path: "/services/:serviceId", label: "Service detail", purpose: "Explain eligibility and requirements" },
      { path: "/applications/new", label: "Application", purpose: "Capture and validate a submission" },
      { path: "/requests", label: "Request status", purpose: "Track submitted requests" },
      { path: "/requests/:requestId/review", label: "Review", purpose: "Process a submitted request" },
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
      { path: "/", label: "Home", purpose: "Explain the value proposition" },
      { path: "/pricing", label: "Pricing", purpose: "Compare plans and conversion paths" },
      { path: "/contact", label: "Contact", purpose: "Capture qualified enquiries" },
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
      { path: "/", label: "Operations overview", purpose: "Monitor operational workload" },
      { path: "/queue", label: "Work queue", purpose: "Triage and assign work" },
      { path: "/approvals", label: "Approvals", purpose: "Review and decide submitted work" },
      { path: "/audit", label: "Audit history", purpose: "Inspect attributable events" },
      { path: "/integrations", label: "Integrations", purpose: "Manage connected services and delivery" },
    ],
    requiredStates: ["loading", "empty", "error", "forbidden", "not-found"],
    integrationsOwnedByConsumer: ["identity", "roles", "operational-API", "event-retention", "external-services"],
  },
] as const;

export type ProjectProfile = (typeof projectProfiles)[number];
export type ProjectProfileId = ProjectProfile["id"];
