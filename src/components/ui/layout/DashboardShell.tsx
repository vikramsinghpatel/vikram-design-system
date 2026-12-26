import type { ReactNode } from "react";
import { ApplicationShell, type ShellNavGroup } from "./ApplicationShell";
import { cn } from "../../../lib/cn";

export type DashboardShellProps = {
  brand: ReactNode;
  navigation: ShellNavGroup[];
  children: ReactNode;
  headerActions?: ReactNode;
  footer?: ReactNode;
  className?: string;
  collapsible?: boolean;
};

export function DashboardShell({ brand, navigation, children, headerActions, footer, className, collapsible = true }: DashboardShellProps) {
  return (
    <div className={cn("min-h-screen", className)}>
      <ApplicationShell brand={brand} navigation={navigation} headerActions={headerActions} footer={footer} variant="sidebar" collapsible={collapsible}>
        {children}
      </ApplicationShell>
    </div>
  );
}
