import { useState } from "react";
import { LiveError, LiveEditor, LivePreview, LiveProvider } from "react-live";
import * as UI from "../ui";
import { Button } from "../ui/Button";
import { Dialog } from "../ui";

function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Confirm changes"
        description="Review before continuing."
      >
        <p className="text-sm">This is an interactive dialog preview.</p>
        <div className="mt-4 flex justify-end">
          <Button onClick={() => setOpen(false)}>Close</Button>
        </div>
      </Dialog>
    </div>
  );
}

const scope = { ...UI, Button, Dialog, DialogDemo };

export function ComponentPlayground({ code }: { code: string }) {
  const [value, setValue] = useState(code);
  const [resetVersion, setResetVersion] = useState(0);
  const [copied, setCopied] = useState(false);

  const reset = () => {
    setValue(code);
    setResetVersion((version) => version + 1);
    setCopied(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <p className="text-xs font-semibold">Code playground</p>
          <p className="mt-0.5 text-[10px] text-foreground-tertiary">Edit the JSX to update the component preview.</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={reset}>Reset</Button>
          <Button size="sm" onClick={copy}>
            <span aria-hidden="true" className="material-symbols-rounded text-sm">{copied ? "check" : "content_copy"}</span>
            {copied ? "Copied" : "Copy code"}
          </Button>
        </div>
      </div>
      <LiveProvider key={resetVersion} code={value} scope={scope}>
        <div className="min-w-0">
          <div className="flex items-center justify-between border-b border-border bg-[#15171b] px-4 py-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#a1a1aa]">Component.jsx</span>
            <span className="text-[10px] text-[#71717a]">Editable JSX</span>
          </div>
          <section aria-label="Editable component code" className="min-w-0 overflow-x-auto bg-[#15171b]">
            <LiveEditor
              onChange={setValue}
              className="min-h-[240px] min-w-full whitespace-pre p-5 font-mono text-[13px] leading-6 text-[#e4e4e7] outline-none"
            />
          </section>
          <LiveError className="whitespace-pre-wrap border-t border-danger/20 bg-danger/10 p-3 text-xs text-danger" />
          <section aria-label="Component preview" className="border-t border-border">
            <div className="flex items-center justify-between border-b border-border bg-surface-muted px-4 py-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-foreground-secondary">Preview</span>
              <span className="text-[10px] text-foreground-tertiary">Live component</span>
            </div>
            <div className="min-h-[180px] overflow-auto p-6">
              <LivePreview className="min-h-[140px]" />
            </div>
          </section>
        </div>
      </LiveProvider>
    </div>
  );
}
