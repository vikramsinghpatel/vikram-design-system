import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button, Card } from "../ui";
import { getSourceBundle } from "../../lib/sourceCatalog";

export function SourceCodePanel({ title, source, filename }: { title: string; source: string; filename: string }) {
  const [copied, setCopied] = useState(false);
  const files = getSourceBundle({ path: filename, content: source });
  const imports = files.flatMap((file) => [...file.content.matchAll(/(?:from\\s*|import\\s*)\"([^\"]+)\"/g)].map((match) => match[1]));
  const externalImports = [...new Set(imports.filter((path) => !path.startsWith(".") && path !== "react"))];
  const copySource = async () => {
    const bundle = files.map((file) => `// ${file.path}\n${file.content.trim()}\n`).join("\n");
    const output = `/* ${title} — copy the files below into your project. */\n\n${bundle}`;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Card padding="md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="mt-1 break-all font-mono text-xs text-foreground-tertiary">{filename}</p>
        </div>
        <Button size="sm" onClick={copySource}>
          {copied ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
          <span aria-live="polite">{copied ? "Bundle copied" : `Copy ${files.length} files`}</span>
        </Button>
      </div>
      <div className="mt-4 space-y-3 rounded-lg bg-surface-muted p-3">
        <div>
          <p className="text-xs font-semibold">Included local files ({files.length})</p>
          <ul className="mt-1.5 space-y-1">
            {files.map((file) => <li key={file.path} className="break-all font-mono text-xs text-foreground-secondary">{file.path}</li>)}
          </ul>
        </div>
        {externalImports.length > 0 && <div>
          <p className="text-xs font-semibold">External dependencies</p>
          <p className="mt-1 text-xs leading-5 text-foreground-secondary">{externalImports.join(", ")}</p>
        </div>}
        <p className="text-xs leading-5 text-foreground-tertiary">The copied bundle includes the source file and its resolvable local TypeScript dependencies. Install the external packages above and include this design system’s theme tokens in your app.</p>
      </div>
      <details className="mt-4">
        <summary className="cursor-pointer rounded-sm text-xs font-medium text-foreground-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">View source files</summary>
        <div className="mt-3 space-y-3">
          {files.map((file) => <div key={file.path} className="overflow-hidden rounded-lg">
            <p className="border-b border-white/10 bg-[#24262b] px-3 py-2 font-mono text-xs text-[#d4d4d8]">{file.path}</p>
            <pre className="max-h-[30rem] overflow-auto bg-[#15171b] p-4 text-xs leading-5 text-[#e4e4e7]"><code>{file.content}</code></pre>
          </div>)}
        </div>
      </details>
    </Card>
  );
}
