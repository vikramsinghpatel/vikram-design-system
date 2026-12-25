import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Code2, Info, Lightbulb } from "lucide-react";
import { getPatternDefinition, patternGroups } from "../patterns/catalog";
import { getPatternModule } from "../patterns/registry";
import { PatternFrame } from "../patterns/PatternFrame";
import { getPatternSource, type SourceFile } from "../lib/sourceCatalog";
import { SourceCodePanel } from "../components/playground/SourceCodePanel";

export function PatternsPage() {
  const { patternId } = useParams();
  const pattern = patternId ? getPatternDefinition(patternId) : undefined;
  const module = patternId ? getPatternModule(patternId) : undefined;
  const [source, setSource] = useState<SourceFile | null>(null);
  useEffect(() => {
    let active = true;
    setSource(null);
    if (patternId) getPatternSource(patternId).then((value) => { if (active) setSource(value); });
    return () => { active = false; };
  }, [patternId]);

  if (!pattern || !module) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <h1 className="text-xl font-semibold">Pattern not found</h1>
        <p className="mt-2 text-sm text-foreground-secondary">This pattern may have moved or is no longer available.</p>
        <NavLink to="/patterns" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
          <ArrowLeft aria-hidden="true" size={16} /> Browse patterns
        </NavLink>
      </div>
    );
  }

  const Preview = module.component;
  const exportedPatternName = source?.content.match(/export\\s+(?:function|const|class)\\s+(\\w+)/)?.[1] ?? "PatternComponent";
  const group = patternGroups.find((entry) => entry.items.some((item) => item.id === pattern.id));
  const index = group?.items.findIndex((item) => item.id === pattern.id) ?? -1;
  const previous = index > 0 ? group?.items[index - 1] : undefined;
  const next = group && index >= 0 ? group.items[index + 1] : undefined;

  return (
    <article className="space-y-9">
      <header id="pattern-overview" className="scroll-mt-24 space-y-5">
        <NavLink to="/patterns" className="inline-flex items-center gap-2 text-sm font-medium text-foreground-secondary transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
          <ArrowLeft aria-hidden="true" size={16} /> Patterns
        </NavLink>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-foreground-tertiary">
              <span>{group?.label ?? pattern.group}</span>
              <span aria-hidden="true">·</span>
              <span>{group?.label === "Marketing" ? "Marketing section" : "Product workflow"}</span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{pattern.label}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-foreground-secondary">{pattern.purpose}</p>
          </div>
          <span className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${source ? "bg-success/10 text-success" : "bg-surface-muted text-foreground-secondary"}`}>
            <span className={`size-1.5 rounded-full ${source ? "bg-success" : "bg-foreground-tertiary"}`} />
            {source ? "Source available" : "Preview only"}
          </span>
        </div>
        <nav aria-label="Pattern page sections" className="flex flex-wrap gap-1 border-b border-border pt-2">
          <a href="#interactive-example" className="rounded-t-lg border-b-2 border-transparent px-3 py-2.5 text-sm font-medium text-foreground-secondary transition-colors hover:border-foreground-tertiary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Example</a>
          <a href="#usage-guidance" className="rounded-t-lg border-b-2 border-transparent px-3 py-2.5 text-sm font-medium text-foreground-secondary transition-colors hover:border-foreground-tertiary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">When to use</a>
          {source && <a href="#implementation-notes" className="rounded-t-lg border-b-2 border-transparent px-3 py-2.5 text-sm font-medium text-foreground-secondary transition-colors hover:border-foreground-tertiary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Source code</a>}
        </nav>
      </header>

      <section id="interactive-example" className="scroll-mt-24 space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Explore the workflow</h2>
            <p className="mt-1 text-sm text-foreground-secondary">{group?.label === "Marketing" ? "Explore the section and how it fits into a complete website." : "Try the example to understand the interaction and its states."}</p>
          </div>
          <span className="text-xs text-foreground-tertiary">Interactive example · Sample data</span>
        </div>
        <PatternFrame id={pattern.id} title={pattern.label} description={pattern.purpose}>
          <Preview />
        </PatternFrame>
      </section>

      <section id="usage-guidance" className="scroll-mt-24 space-y-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">{group?.label === "Marketing" ? "Use this section" : "Decide when to use it"}</h2>
          <p className="mt-1 text-sm text-foreground-secondary">{group?.label === "Marketing" ? "Compose this section with other blocks to build a complete marketing page." : "Keep the workflow focused on the job it is designed to do."}</p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <Lightbulb aria-hidden="true" className="size-4 text-foreground-secondary" />
              <h3 className="text-sm font-semibold">Use this pattern when</h3>
            </div>
            <p className="mt-3 text-sm leading-6 text-foreground-secondary">{pattern.purpose}</p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <Info aria-hidden="true" className="size-4 text-foreground-secondary" />
              <h3 className="text-sm font-semibold">Keep its boundary clear</h3>
            </div>
            <p className="mt-3 text-sm leading-6 text-foreground-secondary">{pattern.boundary}</p>
          </div>
        </div>
        <div className="flex gap-3 rounded-xl border border-border bg-surface-muted/50 p-4 sm:p-5">
          <BookOpen aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-foreground-secondary" />
          <div>
            <h3 className="text-sm font-semibold">Implementation guidance</h3>
            <p className="mt-1 text-sm leading-6 text-foreground-secondary">Treat this as a reusable workflow reference, not a drop-in product feature. Adapt the information architecture, validation rules, permissions, loading and error states to your domain. The preview uses local sample data; connect your own services and persistence in the consuming application.</p>
          </div>
        </div>
      </section>

      {source && (
        <section id="implementation-notes" className="scroll-mt-24 space-y-3">
          <div>
            <div className="flex items-center gap-2">
              <Code2 aria-hidden="true" size={18} className="text-foreground-secondary" />
              <h2 className="text-xl font-semibold tracking-tight">Build from the example</h2>
            </div>
            <p className="mt-1 text-sm leading-6 text-foreground-secondary">The selected pattern implementation and usage are shown below. UI components from this library are assumed to be available in your project; connect business rules and data access in your application layer.</p>
          </div>
          <SourceCodePanel title={pattern.label + " implementation"} filename={source.path} source={source.content} usage={`<${exportedPatternName} />`} usageFilename="Usage.tsx" />
        </section>
      )}

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        {previous ? (
          <NavLink to={`/patterns/${previous.id}`} className="group min-w-0 rounded-lg px-2 py-2 text-sm text-foreground-secondary hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
            <span className="mb-1 block text-xs text-foreground-tertiary">Previous in {group?.label}</span>
            <span className="flex items-center gap-2"><ArrowLeft aria-hidden="true" size={14} />{previous.label}</span>
          </NavLink>
        ) : <span />}
        {next ? (
          <NavLink to={`/patterns/${next.id}`} className="group min-w-0 rounded-lg px-2 py-2 text-right text-sm text-foreground-secondary hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
            <span className="mb-1 block text-xs text-foreground-tertiary">Next in {group?.label}</span>
            <span className="flex items-center justify-end gap-2">{next.label}<ArrowRight aria-hidden="true" size={14} /></span>
          </NavLink>
        ) : <NavLink to="/patterns" className="text-sm font-medium text-primary hover:underline">Browse patterns</NavLink>}
      </footer>
    </article>
  );
}
