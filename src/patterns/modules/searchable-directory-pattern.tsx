import { useMemo, useState } from "react";
import { Badge, Select } from "../../components/ui";
import { SearchableDirectory } from "../../../packages/react/src/patterns";

const people = [
  { id: "U-104", name: "Aarav Mehta", role: "Product designer", team: "Design", status: "Active" },
  { id: "U-103", name: "Maya Sharma", role: "Frontend engineer", team: "Engineering", status: "Active" },
  { id: "U-102", name: "Rohan Kapoor", role: "Product manager", team: "Product", status: "Invited" },
  { id: "U-101", name: "Ishita Rao", role: "QA engineer", team: "Engineering", status: "Active" },
  { id: "U-100", name: "Kabir Joshi", role: "Visual designer", team: "Design", status: "Inactive" },
  { id: "U-099", name: "Ananya Das", role: "Content strategist", team: "Marketing", status: "Active" },
];

export function SearchableDirectoryPattern() {
  const [team, setTeam] = useState("all");
  const filtered = useMemo(
    () => people.filter((person) => team === "all" || person.team === team),
    [team],
  );

  return (
    <div className="space-y-3">
      <div className="max-w-52">
        <Select
          label="Filter by team"
          value={team}
          onChange={(event) => setTeam(event.target.value)}
          options={[
            { label: "All teams", value: "all" },
            { label: "Design", value: "Design" },
            { label: "Engineering", value: "Engineering" },
            { label: "Product", value: "Product" },
            { label: "Marketing", value: "Marketing" },
          ]}
        />
      </div>
      <SearchableDirectory
        items={filtered}
        getKey={(person) => person.id}
        getSearchText={(person) => `${person.name} ${person.role} ${person.team} ${person.status}`}
        label="Team directory"
        searchLabel="Search team members"
        searchPlaceholder="Name, role or team…"
        renderItem={(person) => (
          <div className="flex items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-medium">{person.name}</p>
              <p className="mt-0.5 truncate text-[11px] text-foreground-secondary">
                {person.role} · {person.team} · {person.id}
              </p>
            </div>
            <Badge tone={person.status === "Active" ? "success" : person.status === "Invited" ? "warning" : "neutral"}>
              {person.status}
            </Badge>
          </div>
        )}
        emptyState="No team members match these filters."
      />
    </div>
  );
}
