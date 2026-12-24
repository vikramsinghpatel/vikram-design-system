import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import { LiveError, LiveEditor, LivePreview, LiveProvider } from "react-live";
import { Check, Copy, MoreHorizontal, Pencil, Plus } from "lucide-react";
import * as UI from "../ui";
import { Button } from "../ui/Button";
import { AlertDialog, Dialog, Drawer } from "../ui";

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


function AlertDialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Button variant="destructive" onClick={() => setOpen(true)}>Delete workspace</Button>
      <AlertDialog
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        title="Delete workspace?"
        description="This action cannot be undone. All workspace data will be permanently deleted."
        confirmLabel="Delete workspace"
        tone="destructive"
      />
    </div>
  );
}

function TabsDemo() {
  const [activeTab, setActiveTab] = useState("profile");
  return (
    <UI.Tabs
      value={activeTab}
      onChange={setActiveTab}
      tabs={[
        { label: "Profile", value: "profile", content: "Profile information and preferences." },
        { label: "Billing", value: "billing", content: "Invoices and payment methods." },
        { label: "Security", value: "security", content: "Password and sign-in settings." },
        { label: "Archived", value: "archived", content: "Archived settings.", disabled: true },
      ]}
    />
  );
}

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Button onClick={() => setOpen(true)}>Open drawer</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Product details"
        description="Review contextual information without leaving this page."
        placement="right"
      >
        <div className="space-y-3 text-sm">
          <p className="font-medium">Classic gold necklace</p>
          <p className="text-foreground-secondary">A supporting panel can contain forms, filters, or record details.</p>
          <Button onClick={() => setOpen(false)}>Done</Button>
        </div>
      </Drawer>
    </div>
  );
}

const scope = { ...UI, Button, Dialog, Drawer, React, DialogDemo, AlertDialogDemo, DrawerDemo, TabsDemo, Check, Copy, MoreHorizontal, Pencil, Plus };

export function ComponentPreview({ code }: { code: string }) {
  return (
    <LiveProvider code={code} scope={scope} transformCode={(source) => `<>\n${source}\n</>`}>
      <LiveError className="border-b border-danger/20 bg-danger/10 px-4 py-3 text-xs text-danger" />
      <section aria-label="Live component preview" className="min-h-[180px] overflow-auto p-6 sm:p-8">
        <LivePreview className="min-h-[140px]" />
      </section>
    </LiveProvider>
  );
}

function formatJsx(source: string) {
  const broken = source.trim()
    .replace(/></g, ">\n<")
    .replace(/\s+([A-Za-z_:][\w:.-]*=)/g, "\n$1");
  const lines = broken.split("\n");
  let depth = 0;
  let openingTagDepth = 0;
  let insideTag = false;

  return lines.map((line) => {
    const trimmed = line.trim();
    if (!trimmed) return "";
    if (insideTag) {
      const output = "  ".repeat(openingTagDepth + 1) + trimmed;
      if (trimmed.includes(">")) {
        insideTag = false;
        if (!trimmed.endsWith("/>")) depth = openingTagDepth + 1;
      }
      return output;
    }
    if (trimmed.startsWith("</")) {
      depth = Math.max(0, depth - 1);
      return "  ".repeat(depth) + trimmed;
    }
    if (trimmed.startsWith("<")) {
      const output = "  ".repeat(depth) + trimmed;
      if (!trimmed.includes(">")) {
        insideTag = true;
        openingTagDepth = depth;
      } else if (!trimmed.endsWith("/>") && !trimmed.startsWith("<>")) {
        depth += 1;
      }
      return output;
    }
    return "  ".repeat(depth) + trimmed;
  }).join("\n");
}

export function LiveComponentPlayground({ code, onCodeChange, resetVersion = 0, showPreview = true }: { code: string; onCodeChange?: (code: string) => void; resetVersion?: number; showPreview?: boolean }) {
  const formattedCode = useMemo(() => formatJsx(code), [code]);
  const [value, setValue] = useState(formattedCode);
  const [previewVersion, setPreviewVersion] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setValue(formattedCode);
    setCopied(false);
  }, [formattedCode, resetVersion]);

  const reset = () => {
    setValue(formattedCode);
    onCodeChange?.(formattedCode);
    setPreviewVersion((version) => version + 1);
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
          <p className="text-xs font-semibold">Usage example</p>
          <p className="mt-0.5 text-xs text-foreground-tertiary">Edit the JSX to update the component preview.</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={reset}>Reset</Button>
          <Button size="sm" onClick={copy}>
            {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
            <span aria-live="polite">{copied ? "Copied" : "Copy example"}</span>
          </Button>
        </div>
      </div>
    <LiveProvider key={previewVersion} code={value} scope={scope} transformCode={(source) => `<>\n${source}\n</>`}>
        <div className="min-w-0">
          <div className="flex items-center justify-between border-b border-border bg-[#15171b] px-4 py-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#a1a1aa]">Example.jsx</span>
            <span className="text-xs text-[#71717a]">Editable usage JSX</span>
          </div>
          <section aria-label="Editable component code" className="min-w-0 overflow-x-auto bg-[#15171b] focus-within:ring-2 focus-within:ring-inset focus-within:ring-focus">
            <LiveEditor
              onChange={(nextValue) => { setValue(nextValue); onCodeChange?.(nextValue); }}
              className="min-h-[240px] min-w-full whitespace-pre p-5 font-mono text-[13px] leading-6 text-[#e4e4e7] outline-none"
            />
          </section>
          <LiveError className="whitespace-pre-wrap border-t border-danger/20 bg-danger/10 p-3 text-xs text-danger" />
          {showPreview && (
            <section aria-label="Component preview" className="border-t border-border">
              <div className="flex items-center justify-between border-b border-border bg-surface-muted px-4 py-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-foreground-secondary">Preview</span>
                <span className="text-xs text-foreground-tertiary">Live component</span>
              </div>
              <div className="min-h-[180px] overflow-auto p-6">
                <LivePreview className="min-h-[140px]" />
              </div>
            </section>
          )}
        </div>
      </LiveProvider>
    </div>
  );
}
