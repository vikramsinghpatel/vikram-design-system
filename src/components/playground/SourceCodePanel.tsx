import { useState } from "react";
import { Check, Copy } from "lucide-react";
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
    source.matchAll(/from\s+["'](\.{1,2}\/[^"']+)["']/g),
    (match) => match[1],
  );

  return (
    <Card padding="md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold">{title}</h2>
          <p className="mt-1 font-mono text-xs text-foreground-tertiary">{filename}</p>
        </div>
        <Button size="sm" onClick={copySource}>
          {copied ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
          <span aria-live="polite">{copied ? "Copied" : "Copy source"}</span>
        </Button>
      </div>
      {localImports.length > 0 && (
        <div className="mt-4 rounded-md bg-surface-muted p-3">
          <p className="text-xs font-semibold">Local imports to resolve</p>
          <ul className="mt-2 space-y-1">
            {localImports.map((path) => <li key={path} className="font-mono text-xs text-foreground-secondary">{path}</li>)}
          </ul>
          <p className="mt-2 text-xs leading-5 text-foreground-tertiary">Copy these referenced files or replace the imports with equivalents already present in your product.</p>
        </div>
      )}
      <details className="mt-4">
        <summary className="cursor-pointer rounded-sm text-xs font-medium text-foreground-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">View full source</summary>
        <pre className="mt-3 max-h-[36rem] overflow-auto rounded-lg bg-[#15171b] p-4 text-xs leading-5 text-[#e4e4e7]"><code>{source}</code></pre>
      </details>
    </Card>
  );
}
