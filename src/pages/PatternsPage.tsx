import { useParams } from "react-router-dom";
import { getPatternDefinition } from "../patterns/catalog";
import { getPatternModule } from "../patterns/registry";
import { PatternFrame } from "../patterns/PatternFrame";
import { getPatternSource } from "../lib/sourceCatalog";
import { SourceCodePanel } from "../components/playground/SourceCodePanel";

export function PatternsPage() {
  const { patternId } = useParams();
  const pattern = patternId ? getPatternDefinition(patternId) : undefined;
  const module = patternId ? getPatternModule(patternId) : undefined;

  if (!pattern || !module) return <p className="text-sm text-foreground-secondary">Pattern not found.</p>;

  const Preview = module.component;
  const source = getPatternSource(pattern.id);
  return <div className="space-y-6">
    <header className="border-b border-border pb-6">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">Patterns / {pattern.group}</p>
      <h1 className="mt-2 text-3xl font-semibold">{pattern.label}</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">{pattern.purpose} {pattern.boundary}</p>
    </header>
    {module.framed ? <PatternFrame id={pattern.id} title={pattern.label} description={pattern.purpose}><Preview /></PatternFrame> : <Preview />}
    {source && <SourceCodePanel title="Pattern source" filename={source.path} source={source.content} />}
  </div>;
}
