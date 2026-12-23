import * as React from "react";
import { useState } from "react";
import { LiveError, LiveEditor, LivePreview, LiveProvider } from "react-live";
import * as UI from "../ui";
import { Button } from "../ui/Button";
import { Dialog } from "../ui";

function DialogDemo() {\n  const [open, setOpen] = useState(false);\n  return <div><Button onClick={() => setOpen(true)}>Open dialog</Button><Dialog open={open} onClose={() => setOpen(false)} title="Confirm changes" description="Review before continuing."><p className="text-sm">This is an interactive dialog preview.</p><div className="mt-4 flex justify-end"><Button onClick={() => setOpen(false)}>Close</Button></div></Dialog></div>;\n}\n\nconst scope = { ...UI, Button, Dialog, React, DialogDemo };

export function ComponentPlayground({ code }: { code: string }) {
  const [value, setValue] = useState(code);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setCopied(true); window.setTimeout(() => setCopied(false), 1600); } catch { setCopied(false); }
  };
  return <LiveProvider code={value} scope={scope} noInline>
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-4 py-3"><div><p className="text-xs font-semibold">Code playground</p><p className="mt-0.5 text-[10px] text-foreground-tertiary">Edit the example to see the rendered output.</p></div><div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => setValue(code)}>Reset</Button><Button size="sm" onClick={copy}><span className="material-symbols-rounded text-sm">{copied ? "check" : "content_copy"}</span>{copied ? "Copied" : "Copy code"}</Button></div></div>
      <div className="grid min-h-[320px] lg:grid-cols-2">
        <section className="min-w-0 border-b border-border lg:border-b-0 lg:border-r" aria-label="Editable code"><div className="flex items-center justify-between border-b border-border bg-surface-muted px-4 py-2"><span className="text-[10px] font-semibold uppercase tracking-wider text-foreground-secondary">Example.jsx</span><span className="text-[10px] text-foreground-tertiary">Editable</span></div><LiveEditor className="min-h-[280px] overflow-auto bg-[#15171b] p-4 font-mono text-[12px] leading-6 text-[#e4e4e7] outline-none" /></section>
        <section className="min-w-0" aria-label="Rendered output"><div className="flex items-center justify-between border-b border-border bg-surface-muted px-4 py-2"><span className="text-[10px] font-semibold uppercase tracking-wider text-foreground-secondary">Live output</span><span className="text-[10px] text-foreground-tertiary">Preview</span></div><div className="min-h-[280px] overflow-auto p-6"><LivePreview className="min-h-[220px]" /><LiveError className="mt-3 whitespace-pre-wrap rounded-md bg-danger/10 p-3 text-xs text-danger" /></div></section>
      </div>
    </div>
  </LiveProvider>;
}
