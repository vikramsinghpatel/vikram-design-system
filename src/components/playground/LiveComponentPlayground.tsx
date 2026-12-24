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


function SwitchDemo() {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="max-w-sm space-y-3">
      <UI.Switch checked={enabled} onChange={setEnabled} label="Email notifications" description="Receive updates about important activity." />
      <p className="text-xs text-foreground-secondary" aria-live="polite">{enabled ? "Notifications are enabled." : "Notifications are paused."}</p>
    </div>
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(2);
  return (
    <div className="space-y-3">
      <UI.Pagination page={page} totalPages={8} onChange={setPage} />
      <p className="text-xs text-foreground-secondary" aria-live="polite">Showing page {page} of 8.</p>
    </div>
  );
}

function FileUploadDemo() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <div className="max-w-sm space-y-3">
      <UI.FileUpload
        label="Choose files to upload"
        accept=".pdf,.png,.jpg"
        multiple
        helperText="PDF or image · Up to 10 MB"
        onFilesChange={setFiles}
      />
      <p className="text-xs text-foreground-secondary" aria-live="polite">
        {files.length === 0 ? "No files selected." : `${files.length} file${files.length === 1 ? "" : "s"} selected.`}
      </p>
    </div>
  );
}

function CommandPaletteDemo() {
  const [selected, setSelected] = useState("No command selected");
  return (
    <div className="max-w-sm space-y-3">
      <UI.CommandPalette
        items={[
          { label: "Overview", group: "Pages", description: "View the project overview" },
          { label: "Button", group: "Components", description: "Explore button variants" },
          { label: "Admin dashboard", group: "Templates", description: "Open the dashboard template" },
        ]}
        onSelect={(item) => setSelected(item.label)}
      />
      <p className="text-xs text-foreground-secondary" aria-live="polite">Selected: {selected}</p>
    </div>
  );
}

const scope = { ...UI, Button, Dialog, Drawer, React, DialogDemo, AlertDialogDemo, DrawerDemo, TabsDemo, SwitchDemo, PaginationDemo, FileUploadDemo, CommandPaletteDemo, Check, Copy, MoreHorizontal, Pencil, Plus };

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
    onCodeChange?.(code);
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
          <div className="flex items-center justify-between border-b border-[#34363b] bg-[#252526] px-3 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="size-2 rounded-full bg-[#f87171]" />
              <span className="size-2 rounded-full bg-[#fbbf24]" />
              <span className="size-2 rounded-full bg-[#4ade80]" />
              <span className="ml-2 truncate text-xs text-[#a1a1aa]">component-playground</span>
            </div>
            <span className="shrink-0 text-[11px] text-[#858585]">VS Code style</span>
          </div>
          <div className="flex items-center gap-2 border-b border-[#34363b] border-t-2 border-t-[#8ab4f8] bg-[#1e1e1e] px-3 py-2 text-xs text-[#e4e4e7]">
            <span aria-hidden="true" className="font-semibold text-[#e5c07b]">JSX</span>
            <span>Example.jsx</span>
            {value !== formattedCode && <span aria-label="Unsaved changes" className="size-1.5 rounded-full bg-[#e5c07b]" />}
          </div>
          <section aria-label="Editable component code" className="min-w-0 overflow-x-auto bg-[#1e1e1e] focus-within:ring-2 focus-within:ring-inset focus-within:ring-[#8ab4f8]">
            <LiveEditor
              onChange={(nextValue) => { setValue(nextValue); onCodeChange?.(nextValue); }}
              className="min-h-[240px] min-w-full whitespace-pre px-5 py-4 font-mono text-[13px] leading-[1.7] text-[#d4d4d4] outline-none"
            />
          </section>
          <div className="flex items-center justify-between border-t border-[#34363b] bg-[#252526] px-3 py-1.5 text-[11px] text-[#858585]">
            <span>Example.jsx</span>
            <span>JSX · UTF-8 · Live preview</span>
          </div>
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
