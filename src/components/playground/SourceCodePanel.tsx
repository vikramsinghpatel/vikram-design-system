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

  const imports = Array.from(source.matchAll(/^import\\s+(?:type\\s+)?(?:[\\s\\S]*?)\\s+from\\s+["']([^"']+)["'];?/gm), (match) => match[1]);
  const localImports = imports.filter((path) => path.startsWith("."));
  const externalImports = [...new Set(imports.filter((path) => !path.startsWith(".") && path !== "react"))];

  return (
    <Card padding="md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="mt-1 break-all font-mono text-xs text-foreground-tertiary">{filename}</p>
        </div>
        <Button size="sm" onClick={copySource}>
          {copied ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
          <span aria-live="polite">{copied ? "Copied" : "Copy source"}</span>
        </Button>
      </div>

      {(localImports.length > 0 || externalImports.length > 0) && (
        <div className="mt-4 space-y-3 rounded-lg bg-surface-muted p-3">
          {localImports.length > 0 && (
            <div>
              <p className="text-xs font-semibold">Local files to resolve</p>
              <ul className="mt-1.5 space-y-1">
                {localImports.map((path) => <li key={path} className="break-all font-mono text-xs text-foreground-secondary">{path}</li>)}
              </ul>
            </div>
          )}
          {externalImports.length > 0 && (
            <div>
              <p className="text-xs font-semibold">External dependencies</p>
              <p className="mt-1 text-xs leading-5 text-foreground-secondary">{externalImports.join(", ")}</p>
            </div>
          )}
          <p className="text-xs leading-5 text-foreground-tertiary">This is the component source file, not a complete package install. Copy referenced local files and add required external packages, or replace those imports with equivalents in your project.</p>
        </div>
      )}

      <details className="mt-4">
        <summary className="cursor-pointer rounded-sm text-xs font-medium text-foreground-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">View full source</summary>
        <pre className="mt-3 max-h-[36rem] overflow-auto rounded-lg bg-[#15171b] p-4 text-xs leading-5 text-[#e4e4e7]"><code>{source}</code></pre>
      </details>
    </Card>
  );
}
