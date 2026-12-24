import { useMemo, useState } from "react";
import { Badge, EmptyState, Input, Select } from "../../components/ui";

const people = [
  { name: "Aarav Mehta", role: "Product designer", team: "Design", status: "Active" },
  { name: "Maya Sharma", role: "Frontend engineer", team: "Engineering", status: "Active" },
  { name: "Rohan Kapoor", role: "Product manager", team: "Product", status: "Invited" },
  { name: "Ishita Rao", role: "QA engineer", team: "Engineering", status: "Active" },
  { name: "Kabir Joshi", role: "Visual designer", team: "Design", status: "Inactive" },
  { name: "Ananya Das", role: "Content strategist", team: "Marketing", status: "Active" },
];

export function SearchableDirectoryPattern() {
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState("all");
  const filtered = useMemo(() => people.filter((person) =>
    (team === "all" || person.team === team) &&
    (person.name + " " + person.role + " " + person.team).toLowerCase().includes(query.toLowerCase())
  ), [query, team]);
  return <div className="space-y-3">
    <div className="grid gap-2 sm:grid-cols-[1fr_150px]">
      <Input label="Search people" placeholder="Name, role or team…" value={query} onChange={(event) => setQuery(event.target.value)} />
      <Select label="Team" value={team} onChange={(event) => setTeam(event.target.value)} options={[{label:"All teams",value:"all"},{label:"Design",value:"Design"},{label:"Engineering",value:"Engineering"},{label:"Product",value:"Product"},{label:"Marketing",value:"Marketing"}]} />
    </div>
    <div className="divide-y divide-border rounded-lg border border-border">
      {filtered.length ? filtered.map((person) => <div key={person.name} className="flex items-center justify-between gap-3 px-3 py-3">
        <div className="min-w-0"><p className="truncate text-xs font-medium">{person.name}</p><p className="mt-0.5 truncate text-[11px] text-foreground-secondary">{person.role} · {person.team}</p></div>
        <Badge tone={person.status === "Active" ? "success" : person.status === "Invited" ? "warning" : "neutral"}>{person.status}</Badge>
      </div>) : <EmptyState title="No people found" description="Try a different name or team filter." />}
    </div>
    <p className="text-[11px] text-foreground-tertiary">{filtered.length} of {people.length} people</p>
  </div>;
}
