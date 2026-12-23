import { useParams } from "react-router-dom";
import { templateGroups } from "../config/navigation";

export function TemplatesPage() {
  const { templateId } = useParams();
  const template = templateGroups.flatMap((group) => group.items).find((item) => item.id === templateId);
  return <div className="space-y-6"><header className="border-b border-border pb-6"><p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">Page blueprints</p><h1 className="mt-2 text-3xl font-semibold">{template?.label ?? "Templates"}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">Reusable, responsive page compositions built from the design system components and patterns.</p></header><div className="rounded-xl border border-border bg-surface p-6"><p className="text-sm font-semibold">{template ? template.label : "Template library"}</p><p className="mt-2 max-w-xl text-sm leading-6 text-foreground-secondary">{template ? "This template entry is now part of the library navigation. Its production-ready layout and responsive states will be added as the template is built." : "Choose a template from the left sidebar to open its reference page."}</p></div></div>;
}
