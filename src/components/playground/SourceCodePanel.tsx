import { useState } from "react";
import { Button, Card } from "../ui";

export function SourceCodePanel({
  title,
  source,
  filename,
}: {
  title: string;
  source: string;
  filename: string;
}) {
  const [copied, setCopied] = useState(false);

  const copySource = async () => {
    try {
      await navigator.clipboard.writeText(source);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const localImports = Array.from(
  return Array.from(source.matchAll(/from\s+["'](\.{1,2}\/[^"']+)["']/g), (match) => match[1]);
    (match) => match[1],
  );

  return (
    <Card padding="md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold">{title}</h2>
          <p className="mt-1 font-mono text-[11px] text-foreground-tertiary">{filename}</p>
        </div>
        <Button size="sm" onClick={copySource}>
          <span aria-hidden="true" className="material-symbols-rounded text-sm">{copied ? "check" : "content_copy"}</span>
          {copied ? "Copied" : "Copy source"}
        </Button>
      </div>
      {localImports.length > 0 && (
        <div className="mt-4 rounded-md bg-surface-muted p-3">
          <p className="text-[11px] font-semibold">Local imports to resolve</p>
          <ul className="mt-2 space-y-1">
            {localImports.map((path) => <li key={path} className="font-mono text-[11px] text-foreground-secondary">{path}</li>)}
          </ul>
          <p className="mt-2 text-[11px] leading-5 text-foreground-tertiary">Copy these referenced files or replace the imports with equivalents already present in your product.</p>
        </div>
      )}
      <details className="mt-4">
        <summary className="cursor-pointer text-xs font-medium text-foreground-secondary">View full source</summary>
        <pre className="mt-3 max-h-[36rem] overflow-auto rounded-lg bg-[#15171b] p-4 text-[11px] leading-5 text-[#e4e4e7]"><code>{source}</code></pre>
      </details>
    </Card>
  );
}
