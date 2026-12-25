import { useState, type ChangeEvent } from "react";
import { Upload, X } from "lucide-react";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export function FileUploadFlow() {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");

  const handleFiles = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.currentTarget.files ?? []);
    const allowedMimeTypes = ["application/pdf", "image/png", "image/jpeg"];
    const unsupported = selected.filter((file) => {
      const hasAllowedExtension = /\.(pdf|png|jpe?g)$/i.test(file.name);
      const hasAllowedMimeType = !file.type || allowedMimeTypes.includes(file.type.toLowerCase());
      return !hasAllowedExtension || !hasAllowedMimeType;
    });
    const oversized = selected.filter((file) => file.size > MAX_FILE_SIZE);
    if (unsupported.length || oversized.length) {
      const issues = [
        unsupported.length ? `${unsupported.map((file) => file.name).join(", ")} have an unsupported file type` : "",
        oversized.length ? `${oversized.map((file) => file.name).join(", ")} exceed the 10 MB limit` : "",
      ].filter(Boolean);
      setError(`${issues.join(". ")}.`);
    } else {
      setError("");
      setFiles((current) => [...current, ...selected]);
    }
    event.currentTarget.value = "";
  };

  const removeFile = (index: number) => {
    setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <div className="space-y-3">
      <label className="flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-border px-5 py-8 text-center hover:bg-surface-muted focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus">
        <Upload aria-hidden="true" className="size-6 text-foreground-secondary" />
        <span className="mt-2 text-sm font-medium">Choose files to upload</span>
        <span className="mt-1 text-sm text-foreground-secondary">PDF, PNG or JPG · up to 10 MB each</span>
        <input
          className="sr-only"
          type="file"
          multiple
          accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
          onChange={handleFiles}
        />
      </label>
      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
      {files.map((file, index) => (
        <div key={`${file.name}-${file.lastModified}-${index}`} className="flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2">
          <span className="min-w-0 truncate text-sm">{file.name}</span>
          <button
            type="button"
            aria-label={`Remove ${file.name}`}
            onClick={() => removeFile(index)}
            className="shrink-0 rounded p-1 text-foreground-tertiary hover:bg-surface-muted hover:text-danger focus-visible:outline-2 focus-visible:outline-focus"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
      ))}
      {files.length > 0 && <p role="status" className="text-sm text-foreground-secondary">{files.length} {files.length === 1 ? "file" : "files"} selected.</p>}
    </div>
  );
}
