import { useState } from "react";
import { Badge, Button, Select } from "../../components/ui";
import { ListDetail } from "../../../packages/react/src/patterns";
import { directoryRecords } from "../support";

export function ListDetailPattern() {
  const [status, setStatus] = useState("all");
  const [selectedId, setSelectedId] = useState(directoryRecords[0]?.id ?? "");
  const records = directoryRecords.filter(
    (record) => status === "all" || record.status.toLowerCase() === status,
  );

  return (
    <div className="space-y-3">
      <div className="max-w-52">
        <Select
          label="Filter by status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          options={[
            { label: "All statuses", value: "all" },
            { label: "Active", value: "active" },
            { label: "Pending", value: "pending" },
            { label: "Inactive", value: "inactive" },
          ]}
        />
      </div>
      <ListDetail
        items={records}
        getKey={(record) => record.id}
        getSearchText={(record) => `${record.name} ${record.company} ${record.email} ${record.id}`}
        selectedKey={selectedId}
        onSelectionChange={(record) => setSelectedId(record.id)}
        label="Customer workspace"
        listLabel="Customer records"
        detailLabel="Selected customer"
        searchPlaceholder="Name, company or ID…"
        emptyList="No customers match this status."
        emptyDetail="Choose a customer to inspect their record."
        renderListItem={(record, selected) => (
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-xs font-medium">{record.name}</p>
              <p className="mt-1 truncate text-[11px] text-foreground-secondary">{record.company}</p>
              <p className="mt-1 text-[10px] text-foreground-tertiary">{record.id}</p>
            </div>
            <Badge tone={record.status === "Active" ? "success" : record.status === "Pending" ? "warning" : "neutral"}>
              {record.status}
            </Badge>
          </div>
        )}
        renderDetail={(record) => (
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold">{record.name}</h3>
                <p className="mt-1 text-xs text-foreground-secondary">{record.role} · {record.company}</p>
              </div>
              <Badge tone={record.status === "Active" ? "success" : record.status === "Pending" ? "warning" : "neutral"}>
                {record.status}
              </Badge>
            </div>
            <dl className="grid gap-3 sm:grid-cols-2">
              <div><dt className="text-[10px] text-foreground-tertiary">Customer ID</dt><dd className="mt-1 text-xs font-medium">{record.id}</dd></div>
              <div><dt className="text-[10px] text-foreground-tertiary">Joined</dt><dd className="mt-1 text-xs font-medium">{record.joined}</dd></div>
              <div><dt className="text-[10px] text-foreground-tertiary">Email</dt><dd className="mt-1 break-all text-xs font-medium"><a className="underline underline-offset-2" href={`mailto:${record.email}`}>{record.email}</a></dd></div>
              <div><dt className="text-[10px] text-foreground-tertiary">Location</dt><dd className="mt-1 text-xs font-medium">{record.location}</dd></div>
            </dl>
            <div className="border-t border-border pt-3">
              <h4 className="text-xs font-semibold">Notes</h4>
              <p className="mt-1 text-xs leading-5 text-foreground-secondary">{record.notes}</p>
            </div>
            <Button size="sm" onClick={() => window.location.href = `mailto:${record.email}`}>Contact customer</Button>
          </div>
        )}
      />
      <p className="text-[10px] text-foreground-tertiary">Select a customer to keep their details in context while browsing the list.</p>
    </div>
  );
}
