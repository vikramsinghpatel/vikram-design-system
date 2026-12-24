import { lazy, Suspense, useState } from "react";
import { Button } from "../ui/Button";

const ComponentPreview = lazy(() => import("./LiveComponentPlayground").then((module) => ({ default: module.ComponentPreview })));
const LiveComponentPlayground = lazy(() => import("./LiveComponentPlayground").then((module) => ({ default: module.LiveComponentPlayground })));

export function ComponentPlayground({ code }: { code: string }) {
  const [editorOpen, setEditorOpen] = useState(false);
  const [editedCode, setEditedCode] = useState(code);
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div><p className="text-xs font-semibold">Live preview</p><p className="mt-0.5 text-[10px] text-foreground-tertiary">Rendered component · ready to interact</p></div>
        <Button size="sm" variant="outline" aria-expanded={editorOpen} onClick={() => setEditorOpen((open) => !open)}>{editorOpen ? "Close editor" : "Open interactive editor"}</Button>
      </div>
      <Suspense fallback={<div role="status" className="flex min-h-40 items-center justify-center text-xs text-foreground-secondary">Rendering component preview…</div>}>
        <ComponentPreview code={editedCode} />
      </Suspense>
      {editorOpen && <div className="border-t border-border"><Suspense fallback={<div role="status" className="flex min-h-40 items-center justify-center text-xs text-foreground-secondary">Loading JSX editor…</div>}><LiveComponentPlayground code={code} onCodeChange={setEditedCode} showPreview={false} /></Suspense></div>}
    </div>
  );
}
