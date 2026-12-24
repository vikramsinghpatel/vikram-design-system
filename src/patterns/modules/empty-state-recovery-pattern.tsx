import { CheckCircle2, FolderOpen, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui";

export function EmptyStateRecoveryPattern() {
  const [recovered, setRecovered] = useState(false);
  return <div className="rounded-lg border border-dashed border-border px-5 py-10 text-center">
    {recovered ? <div className="mx-auto max-w-sm"><CheckCircle2 aria-hidden="true" className="mx-auto size-8 text-success" /><h3 className="mt-3 text-sm font-semibold">Your first project is ready</h3><p className="mt-1 text-sm text-foreground-secondary">A starter project was added to this workspace.</p><div className="mt-4 rounded-md bg-surface-muted px-3 py-2 text-left text-sm">Website redesign · Created just now</div><Button className="mt-4" size="sm" variant="outline" onClick={() => setRecovered(false)}>Reset example</Button></div> : <div className="mx-auto max-w-sm"><FolderOpen aria-hidden="true" className="mx-auto size-8 text-foreground-tertiary" /><h3 className="mt-3 text-sm font-semibold">No projects yet</h3><p className="mt-1 text-sm leading-5 text-foreground-secondary">Create your first project to organise work, invite teammates and track progress in one place.</p><Button className="mt-4" size="sm" onClick={() => setRecovered(true)}><Plus aria-hidden="true" className="mr-1 size-4" />Create your first project</Button></div>}
  </div>;
}
