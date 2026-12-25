import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, Copy, FileCode2 } from "lucide-react";
import { Button, Card } from "../ui";
import { getSourceBundle, type SourceBundleFile, type SourceImportIssue } from "../../lib/sourceCatalog";
import { Highlight, themes, type Language } from "prism-react-renderer";

type SourceCodePanelProps = { title: string; source: string; filename: string };

function getPackageName(request: string) {
  if (request.startsWith("@")) return request.split("/").slice(0, 2).join("/");
  return request.split("/")[0];
}

function getLanguage(path: string): Language {
  const extension = path.split(".").pop()?.toLowerCase();
  if (extension === "css") return "css";
  if (extension === "json") return "json";
  if (extension === "html" || extension === "svg") return "markup";
  if (extension === "md") return "markdown";
  if (extension === "sh") return "bash";
  if (extension === "ts" || extension === "tsx") return "tsx";
  return "jsx";
}

export function SourceCodePanel({ title, source, filename }: SourceCodePanelProps) {
  const id = useId();
  const copyTimeout = useRef<number | undefined>(undefined);
  const panelId = `${id}-source-panel`;
  const [files, setFiles] = useState<SourceBundleFile[]>([{ path: filename, content: source }]);
  const [loading, setLoading] = useState(true);
  const [bundleError, setBundleError] = useState(false);
  const [unresolvedImports, setUnresolvedImports] = useState<SourceImportIssue[]>([]);
  const [copyError, setCopyError] = useState("");
  const [activePath, setActivePath] = useState(filename);
  const [copiedFile, setCopiedFile] = useState(false);
  useEffect(() => {
    let active = true;
    setFiles([{ path: filename, content: source }]);
    setActivePath(filename);
    setLoading(true);
    setBundleError(false);
    setUnresolvedImports([]);
    setCopyError("");
    getSourceBundle({ path: filename, content: source })
      .then((bundle) => { if (active) { setFiles(bundle.files); setUnresolvedImports(bundle.unresolvedImports); } })
      .catch(() => { if (active) setBundleError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [filename, source]);
  useEffect(() => () => {
    if (copyTimeout.current !== undefined) window.clearTimeout(copyTimeout.current);
  }, []);
  const activeFile = files.find((file) => file.path === activePath) ?? files[0];
  const imports = files.flatMap((file) => [...file.content.matchAll(/(?:from\s*|import\s*(?:\(\s*)?)["']([^"']+)["']/g)].map((match) => match[1]));
  const externalImports = [...new Set(imports.filter((path) => !path.startsWith(".")).map(getPackageName))].sort();

  const copyText = async () => {
    setCopyError("");
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedFile(true);
      if (copyTimeout.current !== undefined) window.clearTimeout(copyTimeout.current);
      copyTimeout.current = window.setTimeout(() => setCopiedFile(false), 1600);
    } catch {
      setCopiedFile(false);
      setCopyError("Clipboard access is unavailable. Select the code and copy it manually.");
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % files.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + files.length) % files.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = files.length - 1;
    else return;
    event.preventDefault();
    const nextFile = files[nextIndex];
    setActivePath(nextFile.path);
    document.getElementById(`${id}-source-tab-${nextIndex}`)?.focus();
  };

  return (
    <Card padding="md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="mt-1 text-xs text-foreground-tertiary">{loading ? "Loading source files…" : `${files.length} included ${files.length === 1 ? "file" : "files"} · Source bundle`}</p>
        </div>
        <Button size="sm" variant="outline" onClick={copyText}>
          {copiedFile ? <Check aria-hidden="true" size={15} /> : <Copy aria-hidden="true" size={15} />}
          <span>{copiedFile ? "Copied file" : "Copy file"}</span>
        </Button>
      </div>

      {(bundleError || copyError || unresolvedImports.length > 0) && <div role="status" className="mt-3 space-y-1 text-xs text-danger">{bundleError ? <p>The dependency bundle could not be prepared. Only the main source file is available; reload this page to retry.</p> : copyError ? <p>{copyError}</p> : <><p>Some local imports could not be included. Review these dependencies before copying the displayed source.</p>{unresolvedImports.map((issue) => <p key={`${issue.from}:${issue.request}`} className="break-all font-mono">{issue.from} → {issue.request}</p>)}</>}</div>}

      <div className="mt-4 overflow-hidden rounded-xl border border-[#34363b] bg-[#1e1e1e]">
        <div className="flex items-center justify-between border-b border-[#34363b] bg-[#252526] px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="size-2 rounded-full bg-[#f87171]" />
            <span className="size-2 rounded-full bg-[#fbbf24]" />
            <span className="size-2 rounded-full bg-[#4ade80]" />
            <span className="ml-2 truncate text-xs text-[#a1a1aa]">{title}</span>
          </div>
          <span className="shrink-0 text-[11px] text-[#858585]">Source</span>
        </div>

        <div role="tablist" aria-label="Source files" className="flex overflow-x-auto border-b border-[#34363b] bg-[#252526]">
          {files.map((file, index) => {
            const selected = file.path === activeFile.path;
            return (
              <button
                key={file.path}
                id={`${id}-source-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActivePath(file.path)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`flex max-w-64 shrink-0 items-center gap-2 border-r border-[#34363b] px-3 py-2 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#8ab4f8] ${selected ? "border-t-2 border-t-[#8ab4f8] bg-[#1e1e1e] text-[#e4e4e7]" : "border-t-2 border-t-transparent text-[#a1a1aa] hover:bg-[#2d2d30] hover:text-[#e4e4e7]"}`}
              >
                <FileCode2 aria-hidden="true" size={14} className="shrink-0 text-[#75beff]" />
                <span className="truncate">{file.path.replace(/^src\\//, "")}</span>
              </button>
            );
          })}
        </div>

        <div id={panelId} role="tabpanel" tabIndex={0} aria-labelledby={`${id}-source-tab-${files.findIndex((file) => file.path === activeFile.path)}`} className="max-h-[34rem] min-h-64 overflow-auto">
          <Highlight theme={themes.vsDark} code={activeFile.content.trimEnd()} language={getLanguage(activeFile.path)}>
            {({ className, style, tokens, getLineProps, getTokenProps }) => (
              <pre className={`${className} min-w-max py-4 pr-6 text-[12px] leading-[1.65] sm:text-[13px]`} style={{ ...style, margin: 0, background: "#1e1e1e" }}>
                {tokens.map((line, lineIndex) => (
                  <div key={lineIndex} {...getLineProps({ line })} className="table-row">
                    <span aria-hidden="true" className="table-cell select-none px-4 text-right text-[#6e7681]">{lineIndex + 1}</span>
                    <span className="table-cell pr-8">
                      {line.map((token, tokenIndex) => <span key={tokenIndex} {...getTokenProps({ token })} />)}
                    </span>
                  </div>
                ))}
              </pre>
            )}
          </Highlight>
        </div>
        <div className="flex items-center justify-between border-t border-[#34363b] bg-[#252526] px-3 py-1.5 text-[11px] text-[#858585]">
          <span className="truncate">{activeFile.path}</span>
          <span className="shrink-0 pl-3">{getLanguage(activeFile.path).toUpperCase()}</span>
        </div>
      </div>

      <details className="mt-3 text-xs">
        <summary className="cursor-pointer text-foreground-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
          Dependencies and included files
        </summary>
        <div className="mt-3 space-y-3 rounded-lg bg-surface-muted p-3">
          <div>
            <p className="font-semibold">Included local files ({files.length})</p>
            <ul className="mt-1.5 space-y-1">
              {files.map((file) => <li key={file.path} className="break-all font-mono text-foreground-secondary">{file.path}</li>)}
            </ul>
          </div>
          {externalImports.length > 0 && <div>
            <p className="font-semibold">External dependencies</p>
            <p className="mt-1 leading-5 text-foreground-secondary">{externalImports.join(", ")}</p>
            <p className="mt-2 break-all rounded-md bg-surface px-2.5 py-2 font-mono text-foreground-secondary">npm install {externalImports.join(" ")}</p>
          </div>}
          {unresolvedImports.length > 0 && <div>
            <p className="font-semibold text-danger">Unresolved local imports ({unresolvedImports.length})</p>
            <ul className="mt-1.5 space-y-1 text-danger">{unresolvedImports.map((issue) => <li key={`${issue.from}:${issue.request}`} className="break-all font-mono">{issue.from} → {issue.request}</li>)}</ul>
          </div>}
          <p className="leading-5 text-foreground-tertiary">The bundle follows local TypeScript imports and includes the design tokens. Create each file at its displayed path, install the external packages above, enable Tailwind CSS v4, and import tokens.css in your global stylesheet.</p>
        </div>
      </details>
    </Card>
  );
}
