import { useEffect, useState } from "react";
import { useParams, Navigate, NavLink } from "react-router-dom";
import { ArrowLeft, Code2 } from "lucide-react";
import { ComponentPlayground } from "../../components/playground/ComponentPlayground";
import { componentGroups } from "../../config/navigation";
import { getComponentSource, type SourceFile } from "../../lib/sourceCatalog";
import { SourceCodePanel } from "../../components/playground/SourceCodePanel";

import { componentDocs } from "./componentDocs";

export function ComponentLibraryPage() {
  const { componentId = "button" } = useParams();
  const item = componentDocs[componentId];
  const [source, setSource] = useState<SourceFile | null>(null);
  useEffect(() => {
    let active = true;
    setSource(null);
    if (item) getComponentSource(componentId).then((value) => { if (active) setSource(value); });
    return () => { active = false; };
  }, [componentId, item]);
  if (!item) return <Navigate to="/components/button" replace />;

  const group = componentGroups.find((entry) => entry.items.some((component) => component.id === componentId));
  const componentIndex = group?.items.findIndex((component) => component.id === componentId) ?? -1;
  const previous = componentIndex > 0 ? group?.items[componentIndex - 1] : undefined;
  const next = group && componentIndex >= 0 ? group.items[componentIndex + 1] : undefined;

  return (
    <article className="mx-auto max-w-5xl space-y-10">
      <header className="space-y-4">
        <NavLink to="/components" className="inline-flex items-center gap-2 text-sm font-medium text-foreground-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
          <ArrowLeft aria-hidden="true" size={16} /> All components
        </NavLink>
        <div className="space-y-2">
          <p className="text-xs font-medium text-foreground-tertiary">{group?.label ?? "Components"}</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{item.title}</h1>
          <p className="max-w-2xl text-base leading-7 text-foreground-secondary">{item.description}</p>
        </div>
      </header>

      <section aria-labelledby="preview-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 id="preview-heading" className="text-lg font-semibold tracking-tight">Preview</h2>
          <span className="text-xs text-foreground-tertiary">Interactive example</span>
        </div>
        <ComponentPlayground key={componentId} code={item.code} />
      </section>

      <section aria-labelledby="guidance-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="guidance-heading" className="text-lg font-semibold tracking-tight">Usage guidance</h2>
          <p className="text-sm text-foreground-secondary">Decisions that help this component work well in a product interface.</p>
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {item.guidance.map((tip) => (
            <li key={tip} className="flex gap-3 py-3.5 text-sm leading-6 text-foreground-secondary">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground-tertiary" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      {source && (
        <section aria-labelledby="source-heading" className="space-y-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Code2 aria-hidden="true" size={17} className="text-foreground-secondary" />
              <h2 id="source-heading" className="text-lg font-semibold tracking-tight">Source</h2>
            </div>
            <p className="text-sm text-foreground-secondary">The implementation and usage example are shown below. UI components from this library are assumed to be available in your project.</p>
          </div>
          <SourceCodePanel title={item.title} filename={source.path} source={source.content} usage={item.code} usageFilename="Usage.tsx" />
        </section>
      )}

      <nav aria-label="Browse components" className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        {previous ? (
          <NavLink to={`/components/${previous.id}`} className="group rounded-lg py-2 pr-4 text-sm text-foreground-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
            <span className="mb-1 block text-xs text-foreground-tertiary">Previous</span>
            <span className="inline-flex items-center gap-2"><ArrowLeft aria-hidden="true" size={14} />{previous.label}</span>
          </NavLink>
        ) : <span />}
        {next ? (
          <NavLink to={`/components/${next.id}`} className="group rounded-lg py-2 pl-4 text-right text-sm text-foreground-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
            <span className="mb-1 block text-xs text-foreground-tertiary">Next</span>
            <span className="inline-flex items-center gap-2">{next.label}<span aria-hidden="true">→</span></span>
          </NavLink>
        ) : <NavLink to="/components" className="text-sm font-medium text-primary hover:underline">Browse all components</NavLink>}
      </nav>
    </article>
  );
}
