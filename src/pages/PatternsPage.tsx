import { useParams } from "react-router-dom";
import { PatternsShowcase } from "../components/PatternsShowcase";
import { AdditionalPatterns } from "../components/AdditionalPatterns";
import { MarketingPatterns } from "../components/MarketingPatterns";
import { patternItems } from "../config/navigation";

export function PatternsPage() {
  const { patternId } = useParams();
  const pattern = patternItems.find((item) => item.id === patternId);

  if (!pattern) return <p className="text-sm text-foreground-secondary">Pattern not found.</p>;

  return <div className="space-y-6">
    <header className="border-b border-border pb-6">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">Patterns</p>
      <h1 className="mt-2 text-3xl font-semibold">{pattern.label}</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">A reusable, production-minded interface pattern built from shared design system components.</p>
    </header>
    <PatternsShowcase />
    <AdditionalPatterns />
    <MarketingPatterns />
  </div>;
}
