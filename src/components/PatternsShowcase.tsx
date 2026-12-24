import { useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import { Button } from "./ui/Button";
import { Input, Select, Switch, Checkbox, Badge, EmptyState, Progress, Card } from "./ui";

const people = [
  { name: "Aarav Mehta", role: "Product designer", team: "Design", status: "Active" },
  { name: "Maya Sharma", role: "Frontend engineer", team: "Engineering", status: "Active" },
  { name: "Rohan Kapoor", role: "Product manager", team: "Product", status: "Invited" },
  { name: "Ishita Rao", role: "QA engineer", team: "Engineering", status: "Active" },
  { name: "Kabir Joshi", role: "Visual designer", team: "Design", status: "Inactive" },
  { name: "Ananya Das", role: "Content strategist", team: "Marketing", status: "Active" },
];

const orders = [
  { id: "ORD-2048", customer: "Aarav Mehta", date: "18 Dec 2026", amount: 24800, status: "Paid" },
  { id: "ORD-2047", customer: "Maya Sharma", date: "17 Dec 2026", amount: 12600, status: "Pending" },
  { id: "ORD-2046", customer: "Rohan Kapoor", date: "16 Dec 2026", amount: 38200, status: "Paid" },
  { id: "ORD-2045", customer: "Ishita Rao", date: "15 Dec 2026", amount: 9400, status: "Refunded" },
  { id: "ORD-2044", customer: "Kabir Joshi", date: "14 Dec 2026", amount: 17800, status: "Paid" },
  { id: "ORD-2043", customer: "Ananya Das", date: "13 Dec 2026", amount: 21500, status: "Pending" },
];

function PatternCard({ id, number, title, description, children }: { id: string; number: string; title: string; description: string; children: ReactNode }) {
  const { patternId } = useParams();
  if (patternId !== id) return null;
  return <article id={id} className="scroll-mt-24 rounded-xl border border-border bg-surface p-5">
    <div className="mb-5 flex items-start gap-3">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-surface-muted font-mono text-[11px] text-foreground-secondary">{number}</span>
      <div><h3 className="text-sm font-semibold">{title}</h3><p className="mt-1 text-xs leading-5 text-foreground-secondary">{description}</p></div>
    </div>
    {children}
  </article>;
}

function CreateEditFormPattern() {
  const summaryRef = useRef<HTMLDivElement>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("designer");
  const [department, setDepartment] = useState("");
  const [updates, setUpdates] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = "Enter the team member’s full name.";
    if (!email.trim()) next.email = "Enter a work email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email address.";
    if (!department) next.department = "Choose a department.";
    setErrors(next);
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("");
    const next = validate();
    if (Object.keys(next).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus(`Profile ${isEditing ? "updated" : "created"} for ${fullName.trim()}.`);
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setRole("designer");
    setDepartment("");
    setUpdates(false);
    setIsEditing(false);
    setErrors({});
    setStatus("Form reset. No changes were saved.");
  };

  const updateField = (field: string) => {
    if (errors[field]) setErrors((current) => ({ ...current, [field]: "" }));
    setStatus("");
  };

  return <PatternCard id="form-validation" number="03" title="Create / edit form" description="A complete profile form with grouped fields, an accessible error summary, inline validation, reset and success feedback.">
    <form noValidate onSubmit={handleSubmit} className="space-y-5">
      {Object.keys(errors).some((key) => errors[key]) && <div ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby="profile-form-errors" className="rounded-lg border border-danger/30 bg-danger/5 p-3 outline-none focus-visible:ring-2 focus-visible:ring-focus">
        <h4 id="profile-form-errors" className="text-xs font-semibold text-danger">Review the highlighted fields</h4>
        <ul className="mt-2 list-inside list-disc space-y-1 text-xs text-foreground-secondary">
          {errors.fullName && <li><a className="underline underline-offset-2" href="#profile-full-name">Full name: {errors.fullName}</a></li>}
          {errors.email && <li><a className="underline underline-offset-2" href="#profile-email">Work email: {errors.email}</a></li>}
          {errors.department && <li><a className="underline underline-offset-2" href="#profile-department">Department: {errors.department}</a></li>}
        </ul>
      </div>}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] text-foreground-secondary">{isEditing ? "Editing an existing team member." : "Create a new team member profile."}</p>
        <Button type="button" size="sm" variant="outline" onClick={() => {
          if (isEditing) resetForm();
          else {
            setFullName("Aditi Sharma");
            setEmail("aditi@example.com");
            setRole("engineer");
            setDepartment("engineering");
            setUpdates(true);
            setErrors({});
            setStatus("");
            setIsEditing(true);
          }
        }}>{isEditing ? "Switch to create mode" : "Load existing profile"}</Button>
      </div>
      <section aria-labelledby="profile-details-heading" className="space-y-3">
        <div><h4 id="profile-details-heading" className="text-xs font-semibold">Personal details</h4><p className="mt-1 text-[11px] text-foreground-secondary">Basic information used in the team directory.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input id="profile-full-name" label="Full name" placeholder="e.g. Aditi Sharma" value={fullName} error={errors.fullName} autoComplete="name" onChange={(event) => { setFullName(event.target.value); updateField("fullName"); }} />
          <Input id="profile-email" label="Work email" type="email" placeholder="name@company.com" value={email} error={errors.email} autoComplete="email" onChange={(event) => { setEmail(event.target.value); updateField("email"); }} />
        </div>
      </section>
      <section aria-labelledby="profile-work-heading" className="space-y-3 border-t border-border pt-4">
        <div><h4 id="profile-work-heading" className="text-xs font-semibold">Work details</h4><p className="mt-1 text-[11px] text-foreground-secondary">Set the team member’s role and department.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Select label="Primary role" value={role} onChange={(event) => setRole(event.target.value)} options={[{label:"Product designer",value:"designer"},{label:"Frontend engineer",value:"engineer"},{label:"Product manager",value:"manager"}]} />
          <Select id="profile-department" label="Department" value={department} error={errors.department} onChange={(event) => { setDepartment(event.target.value); updateField("department"); }} options={[{label:"Choose department",value:""},{label:"Design",value:"design"},{label:"Engineering",value:"engineering"},{label:"Product",value:"product"},{label:"Operations",value:"operations"}]} />
        </div>
      </section>
      <section className="border-t border-border pt-4">
        <Checkbox label="Send product and company updates" checked={updates} onChange={(event) => setUpdates(event.currentTarget.checked)} description="Optional. The team member can change this preference later." />
      </section>
      <div className="flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] text-foreground-secondary">Fields without an optional label are required.</p>
        <div className="flex justify-end gap-2"><Button type="button" size="sm" variant="outline" onClick={resetForm}>Cancel</Button><Button type="submit" size="sm">{isEditing ? "Save changes" : "Create profile"}</Button></div>
      </div>
      {status && <p role="status" className="rounded-lg border border-success/30 bg-surface-muted p-3 text-xs text-foreground">{status}</p>}
    </form>
  </PatternCard>;
}

export function PatternsShowcase() {
  const [peopleQuery, setPeopleQuery] = useState("");
  const [team, setTeam] = useState("all");
  const [orderQuery, setOrderQuery] = useState("");
  const [orderStatus, setOrderStatus] = useState("all");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [productUpdates, setProductUpdates] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [profilePublic, setProfilePublic] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);
  const [showTips, setShowTips] = useState(true);
  const [inviteEmail, setInviteEmail] = useState("");
  const [invites, setInvites] = useState(["priya@acme.com", "rahul@acme.com"]);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Your weekly report is ready", detail: "Analytics · 10 minutes ago", unread: true },
    { id: 2, title: "Maya mentioned you in a comment", detail: "Project Atlas · 1 hour ago", unread: true },
    { id: 3, title: "Payment successfully received", detail: "Billing · Yesterday", unread: false },
  ]);
  const [recoveredItems, setRecoveredItems] = useState<string[]>([]);

  const filteredPeople = useMemo(() => people.filter((person) =>
    (team === "all" || person.team === team) &&
    `${person.name} ${person.role} ${person.team}`.toLowerCase().includes(peopleQuery.toLowerCase())
  ), [peopleQuery, team]);

  const filteredOrders = useMemo(() => {
    const result = orders.filter((order) =>
      (orderStatus === "all" || order.status === orderStatus) &&
      `${order.id} ${order.customer}`.toLowerCase().includes(orderQuery.toLowerCase())
    );
    return result.sort((a, b) => (a.amount - b.amount) * (sortDirection === "asc" ? 1 : -1));
  }, [orderQuery, orderStatus, sortDirection]);
  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / pageSize));
  const visibleOrders = filteredOrders.slice((page - 1) * pageSize, page * pageSize);

  return <div className="space-y-5">
    <div className="grid gap-4">
      <PatternCard id="searchable-directory" number="01" title="Searchable directory" description="A practical people list with instant search, team filtering and clear status feedback.">
        <div className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-[1fr_150px]">
            <Input label="Search people" placeholder="Name, role or team…" value={peopleQuery} onChange={(event) => setPeopleQuery(event.target.value)} />
            <Select label="Team" value={team} onChange={(event) => setTeam(event.target.value)} options={[{label:"All teams",value:"all"},{label:"Design",value:"Design"},{label:"Engineering",value:"Engineering"},{label:"Product",value:"Product"},{label:"Marketing",value:"Marketing"}]} />
          </div>
          <div className="divide-y divide-border rounded-lg border border-border">
            {filteredPeople.length ? filteredPeople.map((person) => <div key={person.name} className="flex items-center justify-between gap-3 px-3 py-3">
              <div className="min-w-0"><p className="truncate text-xs font-medium">{person.name}</p><p className="mt-0.5 truncate text-[11px] text-foreground-secondary">{person.role} · {person.team}</p></div>
              <Badge tone={person.status === "Active" ? "success" : person.status === "Invited" ? "warning" : "neutral"}>{person.status}</Badge>
            </div>) : <EmptyState title="No people found" description="Try a different name or team filter." />}
          </div>
          <p className="text-[11px] text-foreground-tertiary">{filteredPeople.length} of {people.length} people</p>
        </div>
      </PatternCard>

      <PatternCard id="data-table-toolbar" number="02" title="Data table with toolbar" description="Search, status filters, sortable amount column and pagination in one reusable data-management pattern.">
        <div className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-[1fr_140px]">
            <Input label="Search orders" placeholder="Order ID or customer…" value={orderQuery} onChange={(event) => { setOrderQuery(event.target.value); setPage(1); }} />
            <Select label="Payment status" value={orderStatus} onChange={(event) => { setOrderStatus(event.target.value); setPage(1); }} options={[{label:"All statuses",value:"all"},{label:"Paid",value:"Paid"},{label:"Pending",value:"Pending"},{label:"Refunded",value:"Refunded"}]} />
          </div>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[430px] border-collapse text-left text-xs">
              <thead className="bg-surface-muted"><tr><th scope="col" className="px-3 py-2.5 font-medium text-foreground-secondary">Order</th><th scope="col" className="px-3 py-2.5 font-medium text-foreground-secondary">Customer</th><th scope="col" className="px-3 py-2.5 text-right"><button type="button" onClick={() => setSortDirection((value) => value === "asc" ? "desc" : "asc")} className="font-medium text-foreground-secondary hover:text-foreground">Amount {sortDirection === "asc" ? "↑" : "↓"}</button></th><th scope="col" className="px-3 py-2.5 font-medium text-foreground-secondary">Status</th></tr></thead>
              <tbody className="divide-y divide-border">
                {visibleOrders.map((order) => <tr key={order.id}><td className="px-3 py-3 font-medium">{order.id}<p className="mt-0.5 text-[10px] font-normal text-foreground-tertiary">{order.date}</p></td><td className="px-3 py-3">{order.customer}</td><td className="px-3 py-3 text-right tabular-nums">₹{order.amount.toLocaleString("en-IN")}</td><td className="px-3 py-3"><Badge tone={order.status === "Paid" ? "success" : order.status === "Pending" ? "warning" : "danger"}>{order.status}</Badge></td></tr>)}
                {!visibleOrders.length && <tr><td colSpan={4} className="p-5"><EmptyState title="No matching orders" description="Adjust the search or status filter." /></td></tr>}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between gap-3"><span className="text-[11px] text-foreground-secondary">{filteredOrders.length ? `Showing ${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, filteredOrders.length)} of ${filteredOrders.length}` : "No results"}</span><div className="flex items-center gap-2"><Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</Button><span className="text-[11px] tabular-nums text-foreground-secondary">{page} / {totalPages}</span><Button size="sm" variant="outline" disabled={page >= totalPages} onClick={() => setPage((value) => value + 1)}>Next</Button></div></div>
        </div>
      </PatternCard>

      <CreateEditFormPattern />
      <PatternCard id="preference-controls" number="04" title="Preference controls" description="Grouped preferences with descriptions, switches and independent saveable settings.">
        <div className="space-y-5">
          <section aria-labelledby="notification-settings"><h4 id="notification-settings" className="text-xs font-semibold">Notifications</h4><div className="mt-3 space-y-4"><Switch checked={productUpdates} onChange={setProductUpdates} label="Product updates" description="New features and important announcements." /><Switch checked={weeklyDigest} onChange={setWeeklyDigest} label="Weekly digest" description="A weekly summary of workspace activity." /></div></section>
          <div className="border-t border-border" />
          <section aria-labelledby="privacy-settings"><h4 id="privacy-settings" className="text-xs font-semibold">Privacy & security</h4><div className="mt-3 space-y-4"><Switch checked={profilePublic} onChange={setProfilePublic} label="Public profile" description="Allow other workspace members to view your profile." /><Switch checked={twoFactor} onChange={setTwoFactor} label="Two-step verification" description="Add another layer of sign-in protection." /></div></section>
          <div className="flex justify-end border-t border-border pt-4"><Button size="sm" onClick={() => setShowTips((value) => !value)}> {showTips ? "Hide" : "Show"} preference summary</Button></div>
          {showTips && <p role="status" className="rounded-lg bg-surface-muted p-3 text-[11px] leading-5 text-foreground-secondary">Updates: {productUpdates ? "On" : "Off"} · Weekly digest: {weeklyDigest ? "On" : "Off"} · Public profile: {profilePublic ? "On" : "Off"} · 2-step verification: {twoFactor ? "On" : "Off"}</p>}
        </div>
      </PatternCard>
    </div>

    <PatternCard id="dashboard-overview" number="05" title="Dashboard overview" description="A compact product dashboard combining key metrics, progress and recent activity.">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[["Total revenue","₹8,42,500","+12.8%","payments"],["Orders","1,284","+8.2%","shopping_bag"],["Active customers","846","+5.4%","groups"],["Conversion rate","4.82%","+0.6%","trending_up"]].map(([label,value,change,icon]) => <Card key={label} padding="sm"><div className="flex items-center justify-between text-[11px] text-foreground-secondary"><span>{label}</span><span aria-hidden="true" className="material-symbols-rounded text-base">{icon}</span></div><p className="mt-3 text-xl font-semibold tracking-tight tabular-nums">{value}</p><p className="mt-1 text-[11px] text-success">{change} <span className="text-foreground-tertiary">vs last month</span></p></Card>)}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <Card variant="subtle"><div className="flex items-center justify-between"><div><h4 className="text-xs font-semibold">Monthly target</h4><p className="mt-1 text-[11px] text-foreground-secondary">Revenue performance</p></div><span className="text-sm font-semibold tabular-nums">72%</span></div><div className="mt-4"><Progress value={72} label="Target completion" showValue={false} /></div><div className="mt-2 flex justify-between text-[10px] text-foreground-tertiary"><span>₹7.2L achieved</span><span>₹10L target</span></div></Card>
        <Card variant="subtle"><h4 className="text-xs font-semibold">Recent activity</h4><ul className="mt-3 space-y-3">{[["New order received","ORD-2048 · 10 min ago"],["Payment completed","₹12,600 · 32 min ago"],["New customer added","Ananya Das · 1 hr ago"]].map(([title,meta])=><li key={title} className="flex gap-2.5"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" /><div><p className="text-xs font-medium">{title}</p><p className="mt-0.5 text-[10px] text-foreground-secondary">{meta}</p></div></li>)}</ul></Card>
      </div>
    </PatternCard>
    <PatternCard id="invite-team" number="06" title="Invite team members" description="Collect multiple invitees, show pending invitations and keep the next step obvious.">
      <form onSubmit={(event) => { event.preventDefault(); const email = inviteEmail.trim(); if (email && !invites.includes(email)) setInvites((items) => [...items, email]); setInviteEmail(""); }} className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end"><div className="min-w-0 flex-1"><Input label="Work email" type="email" placeholder="teammate@company.com" value={inviteEmail} onChange={(event) => setInviteEmail(event.target.value)} required /></div><Button type="submit" size="md" disabled={!inviteEmail.trim()}>Add invite</Button></div>
        <div className="rounded-lg border border-border"><div className="flex items-center justify-between border-b border-border px-3 py-2.5"><p className="text-xs font-semibold">Pending invitations</p><Badge>{invites.length} pending</Badge></div>{invites.length ? <ul className="divide-y divide-border">{invites.map((email) => <li key={email} className="flex items-center justify-between gap-3 px-3 py-2.5"><span className="truncate text-xs">{email}</span><div className="flex items-center gap-2"><Badge tone="warning">Pending</Badge><button type="button" onClick={() => setInvites((items) => items.filter((item) => item !== email))} aria-label="Remove invitation" className="rounded p-1 text-foreground-tertiary hover:bg-surface-muted hover:text-foreground"><span aria-hidden="true" className="material-symbols-rounded text-base">close</span></button></div></li>)}</ul> : <p className="px-3 py-6 text-center text-xs text-foreground-secondary">No pending invitations.</p>}</div>
      </form>
    </PatternCard>

    <PatternCard id="notification-center" number="07" title="Notification center" description="Group recent updates, distinguish unread items and provide a clear mark-as-read action.">
      <div className="overflow-hidden rounded-lg border border-border"><div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-3"><div><h4 className="text-xs font-semibold">Recent notifications</h4><p className="mt-0.5 text-[11px] text-foreground-secondary">{notifications.filter((item) => item.unread).length} unread</p></div><Button size="sm" variant="outline" disabled={!notifications.some((item) => item.unread)} onClick={() => setNotifications((items) => items.map((item) => ({ ...item, unread: false })))}>Mark all as read</Button></div>
      <ul className="divide-y divide-border">{notifications.map((item) => <li key={item.id} className={"flex gap-3 px-3 py-3 " + (item.unread ? "bg-primary/[0.035]" : "")}><span aria-hidden="true" className={"material-symbols-rounded mt-0.5 text-lg " + (item.unread ? "text-primary" : "text-foreground-tertiary")}>notifications</span><div className="min-w-0 flex-1"><p className="text-xs font-medium">{item.title}</p><p className="mt-1 text-[11px] text-foreground-secondary">{item.detail}</p></div>{item.unread && <button type="button" onClick={() => setNotifications((items) => items.map((entry) => entry.id === item.id ? { ...entry, unread: false } : entry))} className="shrink-0 text-[11px] font-medium text-primary hover:underline">Mark read</button>}</li>)}</ul></div>
    </PatternCard>

    <PatternCard id="empty-state-recovery" number="08" title="Empty state & recovery" description="Explain why a space is empty and give users a direct, low-friction way to get started.">
      <div className="rounded-lg border border-dashed border-border px-5 py-10 text-center">{recoveredItems.length ? <div className="mx-auto max-w-sm"><span aria-hidden="true" className="material-symbols-rounded text-3xl text-success">task_alt</span><h4 className="mt-3 text-sm font-semibold">Your first project is ready</h4><p className="mt-1 text-xs text-foreground-secondary">A starter project was added to this workspace.</p><div className="mt-4 rounded-md bg-surface-muted px-3 py-2 text-left text-xs">{recoveredItems[0]}</div><Button className="mt-4" size="sm" variant="outline" onClick={() => setRecoveredItems([])}>Reset example</Button></div> : <div className="mx-auto max-w-sm"><span aria-hidden="true" className="material-symbols-rounded text-3xl text-foreground-tertiary">folder_open</span><h4 className="mt-3 text-sm font-semibold">No projects yet</h4><p className="mt-1 text-xs leading-5 text-foreground-secondary">Create your first project to organise work, invite teammates and track progress in one place.</p><Button className="mt-4" size="sm" onClick={() => setRecoveredItems(["Website redesign · Created just now"])}><span aria-hidden="true" className="material-symbols-rounded mr-1 text-base">add</span>Create your first project</Button></div>}</div>
    </PatternCard>
  </div>;
}
