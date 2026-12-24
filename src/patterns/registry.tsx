import type { ComponentType } from "react";
import type { PatternId } from "./catalog";
import { MarketingPatterns } from "../components/MarketingPatterns";
import { SearchableDirectoryPattern } from "./modules/searchable-directory-pattern";
import { DataTableToolbarPattern } from "./modules/data-table-toolbar-pattern";
import { CreateEditFormPattern } from "./modules/create-edit-form-pattern";
import { PreferenceControlsPattern } from "./modules/preference-controls-pattern";
import { DashboardOverviewPattern } from "./modules/dashboard-overview-pattern";
import { InviteTeamPattern } from "./modules/invite-team-pattern";
import { NotificationCenterPattern } from "./modules/notification-center-pattern";
import { EmptyStateRecoveryPattern } from "./modules/empty-state-recovery-pattern";
import { ListDetailPattern } from "./modules/list-detail-pattern";
import { BulkActionsPattern } from "./modules/bulk-actions-pattern";
import { ImportExportPattern } from "./modules/import-export-pattern";
import { RolePermissionsPattern } from "./modules/role-permissions-pattern";
import { CheckoutFlow } from "./modules/checkout-flow";
import { OnboardingFlow } from "./modules/onboarding-flow";
import { PricingComparison } from "./modules/pricing-comparison";
import { SupportInbox } from "./modules/support-inbox";
import { ApprovalWorkflow } from "./modules/approval-workflow";
import { FileUploadFlow } from "./modules/file-upload-flow";
import { ActivityFeed } from "./modules/activity-feed";
import { SettingsLayoutPattern } from "./modules/settings-layout-pattern";
import { UserManagementPattern } from "./modules/user-management-pattern";
import { AuditLogPattern } from "./modules/audit-log-pattern";
import { ApiKeyManagementPattern } from "./modules/api-key-management-pattern";
import { BillingInvoicesPattern } from "./modules/billing-invoices-pattern";
import { UsageLimitsPattern } from "./modules/usage-limits-pattern";
import { WorkspaceSwitcherPattern } from "./modules/workspace-switcher-pattern";
import { SessionManagementPattern } from "./modules/session-management-pattern";
import { IntegrationConnectionsPattern } from "./modules/integration-connections-pattern";
import { WebhookDeliveryPattern } from "./modules/webhook-delivery-pattern";
import { PrivacyRequestsPattern } from "./modules/privacy-requests-pattern";
import { KanbanBoardPattern } from "./modules/kanban-board-pattern";
import { ProductCataloguePattern } from "./modules/product-catalogue-pattern";
import { HelpCenterPattern } from "./modules/help-center-pattern";

export type PatternModule = { component: ComponentType; framed: boolean };

export const patternRegistry: Record<PatternId, PatternModule> = {
  "dashboard-overview": { component: DashboardOverviewPattern, framed: true },
  "searchable-directory": { component: SearchableDirectoryPattern, framed: true },
  "data-table-toolbar": { component: DataTableToolbarPattern, framed: true },
  "form-validation": { component: CreateEditFormPattern, framed: true },
  "preference-controls": { component: PreferenceControlsPattern, framed: true },
  "invite-team": { component: InviteTeamPattern, framed: true },
  "notification-center": { component: NotificationCenterPattern, framed: true },
  "empty-state-recovery": { component: EmptyStateRecoveryPattern, framed: true },
  "list-detail": { component: ListDetailPattern, framed: true },
  "bulk-actions": { component: BulkActionsPattern, framed: true },
  "import-export": { component: ImportExportPattern, framed: true },
  "role-permissions": { component: RolePermissionsPattern, framed: true },
  "checkout-flow": { component: CheckoutFlow, framed: true },
  "onboarding-checklist": { component: OnboardingFlow, framed: true },
  "pricing-comparison": { component: PricingComparison, framed: true },
  "support-inbox": { component: SupportInbox, framed: true },
  "approval-workflow": { component: ApprovalWorkflow, framed: true },
  "file-upload": { component: FileUploadFlow, framed: true },
  "activity-feed": { component: ActivityFeed, framed: true },
  "settings-layout": { component: SettingsLayoutPattern, framed: true },
  "user-management": { component: UserManagementPattern, framed: true },
  "audit-log": { component: AuditLogPattern, framed: true },
  "api-key-management": { component: ApiKeyManagementPattern, framed: true },
  "billing-invoices": { component: BillingInvoicesPattern, framed: true },
  "usage-limits": { component: UsageLimitsPattern, framed: true },
  "workspace-switcher": { component: WorkspaceSwitcherPattern, framed: true },
  "session-management": { component: SessionManagementPattern, framed: true },
  "integration-connections": { component: IntegrationConnectionsPattern, framed: true },
  "webhook-delivery": { component: WebhookDeliveryPattern, framed: true },
  "privacy-requests": { component: PrivacyRequestsPattern, framed: true },
  "kanban-board": { component: KanbanBoardPattern, framed: true },
  "product-catalogue": { component: ProductCataloguePattern, framed: true },
  "help-center": { component: HelpCenterPattern, framed: true },
  "marketing-hero": { component: MarketingPatterns, framed: true },
  "product-hero-split": { component: MarketingPatterns, framed: true },
  "ecosystem-grid": { component: MarketingPatterns, framed: true },
  "feature-story": { component: MarketingPatterns, framed: true },
  "capability-grid": { component: MarketingPatterns, framed: true },
  "pricing-plans": { component: MarketingPatterns, framed: true },
  "security-trust": { component: MarketingPatterns, framed: true },
  "logo-cloud": { component: MarketingPatterns, framed: true },
  "feature-grid": { component: MarketingPatterns, framed: true },
  "testimonial-section": { component: MarketingPatterns, framed: true },
  "faq-section": { component: MarketingPatterns, framed: true },
  "cta-band": { component: MarketingPatterns, framed: true },
  "contact-form": { component: MarketingPatterns, framed: true },
  "multi-column-footer": { component: MarketingPatterns, framed: true },
};

export function getPatternModule(id: string): PatternModule | undefined {
  return patternRegistry[id as keyof typeof patternRegistry];
}
