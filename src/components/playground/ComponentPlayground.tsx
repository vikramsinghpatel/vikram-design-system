import { lazy, Suspense, useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "../ui/actions/Button";

const ComponentPreview = lazy(() => import("./LiveComponentPlayground").then((module) => ({ default: module.ComponentPreview })));
const LiveComponentPlayground = lazy(() => import("./LiveComponentPlayground").then((module) => ({ default: module.LiveComponentPlayground })));

export function ComponentPlayground({ code }: { code: string }) {
  const [editorOpen, setEditorOpen] = useState(false);
  const [editedCode, setEditedCode] = useState(code);
  const [editorResetVersion, setEditorResetVersion] = useState(0);

  useEffect(() => {
    setEditedCode(code);
    setEditorOpen(false);
  }, [code]);

  const hasChanges = editedCode !== code;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <p className="text-sm font-semibold">Interactive preview</p>
          <p className="mt-0.5 text-xs text-foreground-tertiary">Try the component, then edit the example to explore variations.</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {hasChanges && !editorOpen && (
            <Button size="sm" variant="ghost" onClick={() => { setEditedCode(code); setEditorResetVersion((version) => version + 1); }}>
              <RotateCcw aria-hidden="true" size={14} /> Reset
            </Button>
          )}
          <Button size="sm" variant={editorOpen ? "secondary" : "outline"} aria-expanded={editorOpen} aria-controls="component-example-editor" onClick={() => setEditorOpen((open) => !open)}>
            {editorOpen ? "Close editor" : "Edit example"}
          </Button>
        </div>
      </div>
      <Suspense fallback={<div role="status" className="flex min-h-40 items-center justify-center text-sm text-foreground-secondary">Loading preview…</div>}>
        <ComponentPreview code={editedCode} />
      </Suspense>
      {editorOpen && (
        <div id="component-example-editor" className="border-t border-border">
          <Suspense fallback={<div role="status" className="flex min-h-40 items-center justify-center text-sm text-foreground-secondary">Loading editor…</div>}>
            <LiveComponentPlayground code={code} onCodeChange={setEditedCode} resetVersion={editorResetVersion} showPreview={false} />
          </Suspense>
        </div>
      )}
    </div>
  );
}
