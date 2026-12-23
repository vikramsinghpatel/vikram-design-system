import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { PatternsShowcase } from "../components/PatternsShowcase";

export function PatternsPage() {
  const { patternId } = useParams();
  useEffect(() => {
    if (!patternId) return;
    const frame = window.requestAnimationFrame(() => document.getElementById(patternId)?.scrollIntoView({ block: "start" }));
    return () => window.cancelAnimationFrame(frame);
  }, [patternId]);
  return <div className="space-y-6"><header className="border-b border-border pb-6"><p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">Composed experiences</p><h1 className="mt-2 text-3xl font-semibold">Patterns</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">Production-minded examples that combine shared components into repeatable product workflows.</p></header><PatternsShowcase /></div>;
}
