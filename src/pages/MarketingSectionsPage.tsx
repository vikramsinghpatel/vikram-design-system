import { Navigate, useParams } from "react-router-dom";
import { MarketingPatterns } from "../components/MarketingPatterns";
import { marketingSectionGroups } from "../config/navigation";

export function MarketingSectionsPage() {
  const { sectionId } = useParams();
  const section = marketingSectionGroups.flatMap((group) => group.items).find((item) => item.id === sectionId);
  if (!section) return <Navigate to="/sections/marketing-hero" replace />;
  return <article className="space-y-6">
    <header className="border-b border-border pb-6">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">Marketing sections</p>
      <h1 className="mt-2 text-3xl font-semibold">{section.label}</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">A reusable page content section. Compose it into a complete marketing page template; it is not a standalone product workflow pattern.</p>
    </header>
    <MarketingPatterns />
  </article>;
}
