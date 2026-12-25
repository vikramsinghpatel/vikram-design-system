import { Upload } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "../../components/ui";
import { type ImportRecord, type ImportField, parseCsv, downloadCsv } from "../support";

export function ImportExportPattern() {
  const [records, setRecords] = useState<ImportRecord[]>([
    { name: "Aarav Mehta", email: "aarav@example.com", role: "Administrator" },
    { name: "Maya Sharma", email: "maya@example.com", role: "Editor" },
    { name: "Rohan Kapoor", email: "rohan@example.com", role: "Viewer" },
  ]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<string[][]>([]);
  const [mapping, setMapping] = useState<Record<ImportField, string>>({ name: "name", email: "email", role: "role" });
  const [fileName, setFileName] = useState("");
  const [message, setMessage] = useState("");
  const [imported, setImported] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const preview = rows.map((row, index) => {
    const getValue = (field: ImportField) => {
      const column = headers.indexOf(mapping[field]);
      return column >= 0 ? (row[column] ?? "").trim() : "";
    };
    const record = { name: getValue("name"), email: getValue("email"), role: getValue("role") };
    const errors = [
      !record.name ? "Name is required" : "",
      !record.email ? "Email is required" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email) ? "Email is invalid" : "",
      !record.role ? "Role is required" : "",
    ].filter(Boolean);
    return { ...record, index, errors };
  });
  const validRows = preview.filter((row) => row.errors.length === 0);
  const invalidRows = preview.filter((row) => row.errors.length > 0);
  const mappedColumns = Object.values(mapping).filter(Boolean);
  const missingMappings = (["name", "email", "role"] as ImportField[]).filter((field) => !mapping[field]);
  const mappingIssue = new Set(mappedColumns).size !== mappedColumns.length
    ? "Each required field must use a different CSV column."
    : missingMappings.length
      ? `Map a CSV column to ${missingMappings.join(", ")}.`
      : "";

  const handleFile = async (file?: File) => {
    if (!file) return;
    setHeaders([]);
    setRows([]);
    setFileName("");
    setImported(false);
    setMessage("");
    if (!file.name.toLowerCase().endsWith(".csv")) { setMessage("Choose a .csv file to continue."); return; }
    if (file.size > 10 * 1024 * 1024) { setMessage("Choose a CSV file smaller than 10 MB."); return; }
    let parsed: string[][];
    try {
      parsed = parseCsv(await file.text());
    } catch {
      setMessage("The CSV could not be read. Check its formatting and try again.");
      return;
    }
    if (parsed.length < 2) { setMessage("The CSV needs a header row and at least one data row."); return; }
    const nextHeaders = parsed[0].map((header) => header.trim());
    if (!nextHeaders.length || nextHeaders.some((header) => !header)) {
      setMessage("Every CSV column must have a header.");
      return;
    }
    const normalizedHeaders = nextHeaders.map((header) => header.toLocaleLowerCase());
    if (new Set(normalizedHeaders).size !== normalizedHeaders.length) {
      setMessage("The CSV contains duplicate column headers. Rename them and try again.");
      return;
    }
    if (parsed.slice(1).some((row) => row.length !== nextHeaders.length)) {
      setMessage("Every CSV data row must have the same number of columns as the header.");
      return;
    }
    setHeaders(nextHeaders);
    setRows(parsed.slice(1));
    setMapping({
      name: nextHeaders.find((header) => ["name", "full_name", "fullname", "full name"].includes(header.trim().toLowerCase())) ?? nextHeaders[0] ?? "",
      email: nextHeaders.find((header) => header.toLowerCase() === "email") ?? nextHeaders[1] ?? "",
      role: nextHeaders.find((header) => header.toLowerCase() === "role") ?? nextHeaders[2] ?? "",
    });
    setFileName(file.name);
    setImported(false);
    setMessage("");
  };

  const importValidRows = () => {
    if (mappingIssue) {
      setMessage(mappingIssue);
      return;
    }
    const additions = validRows.map(({ name, email, role }) => ({ name, email, role }));
    setRecords((current) => [...current, ...additions]);
    setImported(true);
    setMessage(`${additions.length} records imported. ${invalidRows.length} invalid rows were skipped.`);
  };

  const resetImport = () => {
    setHeaders([]);
    setRows([]);
    setFileName("");
    setImported(false);
    setMessage("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return <div className="space-y-4">
    <section aria-labelledby="import-heading" className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div><h3 id="import-heading" className="text-sm font-semibold">Import records</h3><p className="mt-1 text-sm text-foreground-secondary">Upload a CSV, map its columns and validate rows before importing.</p></div>
        <Button size="sm" variant="outline" onClick={() => downloadCsv("records-import-template.csv", [["name", "email", "role"], ["Neha Verma", "neha@example.com", "Editor"]])}>Download sample CSV</Button>
      </div>
      <label className="flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-border bg-surface px-4 py-5 text-center hover:bg-surface-muted focus-within:outline-2 focus-within:outline-focus">
        <Upload aria-hidden="true" className="size-6 text-foreground-secondary" />
        <span className="mt-2 text-sm font-medium">Choose CSV file</span>
        <span className="mt-1 text-sm text-foreground-secondary">CSV format · headers required</span>
        <input ref={fileInputRef} aria-label="Choose CSV file" type="file" accept=".csv,text/csv" className="sr-only" onChange={(event) => { const input = event.currentTarget; void handleFile(input.files?.[0]).finally(() => { input.value = ""; }); }} />
      </label>
      {fileName && <p className="text-sm text-foreground-secondary">Selected: <span className="font-medium text-foreground">{fileName}</span></p>}
      {rows.length > 0 && !imported && <div className="space-y-3 rounded-lg border border-border p-3">
        <div className="flex flex-wrap items-center justify-between gap-2"><h4 className="text-sm font-semibold">Map columns</h4><span className="text-sm text-foreground-secondary">{rows.length} rows detected</span></div>
        <div className="grid gap-2 sm:grid-cols-3">
          {(["name", "email", "role"] as ImportField[]).map((field) => <label key={field} className="space-y-1 text-sm font-medium capitalize">{field}<select aria-label={`Map ${field} column`} value={mapping[field]} onChange={(event) => setMapping((current) => ({ ...current, [field]: event.target.value }))} className="h-9 w-full rounded-md border border-border bg-surface px-2 text-sm"><option value="">Do not map</option>{headers.map((header) => <option key={header} value={header}>{header}</option>)}</select></label>)}
        </div>
        {mappingIssue && <p role="alert" className="text-sm text-danger">{mappingIssue}</p>}
        <div className="overflow-x-auto rounded-md border border-border">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="bg-surface-muted"><tr><th scope="col" className="px-2 py-2 font-medium">Row</th><th scope="col" className="px-2 py-2 font-medium">Name</th><th scope="col" className="px-2 py-2 font-medium">Email</th><th scope="col" className="px-2 py-2 font-medium">Role</th><th scope="col" className="px-2 py-2 font-medium">Validation</th></tr></thead>
            <tbody className="divide-y divide-border">{preview.map((row) => <tr key={row.index}><td className="px-2 py-2 tabular-nums">{row.index + 2}</td><td className="px-2 py-2">{row.name || "—"}</td><td className="px-2 py-2">{row.email || "—"}</td><td className="px-2 py-2">{row.role || "—"}</td><td className="px-2 py-2">{row.errors.length ? <span className="text-danger">{row.errors.join(", ")}</span> : <span className="text-success">Valid</span>}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm text-foreground-secondary"><span className="font-medium text-success">{validRows.length} valid</span> · <span className="font-medium text-danger">{invalidRows.length} invalid</span></p><div className="flex gap-2"><Button size="sm" variant="outline" onClick={resetImport}>Cancel</Button><Button size="sm" disabled={!validRows.length || Boolean(mappingIssue)} onClick={importValidRows}>Import {validRows.length} valid rows</Button></div></div>
      </div>}
      {imported && <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-success/30 bg-surface-muted p-3"><p className="text-sm font-medium">Import complete</p><Button size="sm" variant="outline" onClick={resetImport}>Import another file</Button></div>}
    </section>
    <section aria-labelledby="export-heading" className="space-y-3 border-t border-border pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 id="export-heading" className="text-sm font-semibold">Export records</h3><p className="mt-1 text-sm text-foreground-secondary">Download the current records as a CSV file.</p></div><Button size="sm" onClick={() => downloadCsv("records-export.csv", [["name", "email", "role"], ...records.map((record) => [record.name, record.email, record.role])])}>Export CSV</Button></div>
      <div className="overflow-hidden rounded-md border border-border">
        <div className="grid grid-cols-3 bg-surface-muted px-3 py-2 text-sm font-medium text-foreground-secondary"><span>Name</span><span>Email</span><span>Role</span></div>
        {records.map((record, index) => <div key={record.email + index} className="grid grid-cols-3 gap-2 border-t border-border px-3 py-2 text-sm"><span className="truncate">{record.name}</span><span className="truncate">{record.email}</span><span className="truncate">{record.role}</span></div>)}
        <p className="border-t border-border px-3 py-2 text-sm text-foreground-tertiary">{records.length} records available to export</p>
      </div>
    </section>
    {message && <p role="status" className="rounded-md bg-surface-muted p-3 text-sm text-foreground-secondary">{message}</p>}
    <p className="text-sm text-foreground-tertiary">This is a browser-only demo. Imports update this preview's local state; no server or database is connected.</p>
  </div>;
}
