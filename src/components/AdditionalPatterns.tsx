import { useState, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import { Badge, Button, Card, Checkbox, Input, Progress, Select, Switch } from "./ui";

function PatternFrame({ id, title, description, children }: { id: string; title: string; description: string; children: ReactNode }) {
  const { patternId } = useParams();
  if (patternId !== id) return null;
  return <article className="rounded-xl border border-border bg-surface p-5">
    <header className="mb-5"><h2 className="text-sm font-semibold">{title}</h2><p className="mt-1 text-xs leading-5 text-foreground-secondary">{description}</p></header>
    {children}
  </article>;
}

function CheckoutFlow() {
  const [step, setStep] = useState(1);
  const [delivery, setDelivery] = useState("standard");
  return <div className="space-y-4">
    <div className="flex items-center gap-2">{["Delivery", "Payment", "Review"].map((label, i) => <div key={label} className="flex flex-1 items-center gap-2"><span className={"flex size-7 items-center justify-center rounded-full text-xs " + (step >= i + 1 ? "bg-primary text-on-primary" : "bg-surface-muted text-foreground-secondary")}>{i + 1}</span><span className="text-xs text-foreground-secondary">{label}</span></div>)}</div>
    <Progress value={step / 3 * 100} label="Checkout progress" showValue={false} />
    {step === 1 && <div className="space-y-3"><Input label="Delivery address" defaultValue="221B Baker Street, London" /><Select label="Delivery speed" value={delivery} onChange={(e) => setDelivery(e.target.value)} options={[{label:"Standard · Free",value:"standard"},{label:"Express · ₹99",value:"express"}]} /></div>}
    {step === 2 && <div className="rounded-lg border border-border p-4"><p className="text-xs font-semibold">Payment method</p><p className="mt-2 text-xs text-foreground-secondary">•••• •••• •••• 4242 · Visa</p><Checkbox className="mt-3" label="Save this payment method" defaultChecked /></div>}
    {step === 3 && <Card variant="subtle"><div className="flex justify-between text-xs"><span>Subtotal</span><span>₹2,499</span></div><div className="mt-2 flex justify-between text-xs"><span>Delivery</span><span>{delivery === "express" ? "₹99" : "Free"}</span></div><div className="mt-3 flex justify-between border-t border-border pt-3 text-sm font-semibold"><span>Total</span><span>{delivery === "express" ? "₹2,598" : "₹2,499"}</span></div></Card>}
    <div className="flex justify-between"><Button size="sm" variant="outline" disabled={step === 1} onClick={() => setStep((v) => v - 1)}>Back</Button><Button size="sm" onClick={() => setStep((v) => v === 3 ? 1 : v + 1)}>{step === 3 ? "Place order" : "Continue"}</Button></div>
  </div>;
}

function OnboardingFlow() {
  const [done, setDone] = useState(["profile"]);
  const tasks = [{id:"profile",label:"Complete your profile",detail:"Add your name and profile photo."},{id:"team",label:"Invite your team",detail:"Bring collaborators into your workspace."},{id:"project",label:"Create a project",detail:"Give your team a place to get started."},{id:"connect",label:"Connect an integration",detail:"Bring your existing tools together."}];
  return <div className="space-y-4"><div className="flex items-center justify-between"><div><p className="text-xs font-semibold">Workspace setup</p><p className="mt-1 text-[11px] text-foreground-secondary">{done.length} of {tasks.length} steps completed</p></div><Badge tone="success">{Math.round(done.length / tasks.length * 100)}%</Badge></div><Progress value={done.length / tasks.length * 100} label="Setup progress" showValue={false} /><div className="divide-y divide-border rounded-lg border border-border">{tasks.map((task) => <label key={task.id} className="flex cursor-pointer items-start gap-3 p-3"><input type="checkbox" aria-label={task.label} checked={done.includes(task.id)} onChange={(event) => setDone((items) => event.currentTarget.checked ? [...items, task.id] : items.filter((id) => id !== task.id))} className="mt-0.5 size-4 accent-primary" /><span className="min-w-0"><span className="block text-xs font-medium">{task.label}</span><span className="mt-1 block text-[11px] text-foreground-secondary">{task.detail}</span></span></label>)}</div></div>;
}

function PricingComparison() {
  const [annual, setAnnual] = useState(true);
  const plans = [{name:"Starter",price:annual ? "₹499" : "₹599",features:["Up to 3 team members","Basic analytics","Email support"]},{name:"Growth",price:annual ? "₹1,499" : "₹1,799",features:["Unlimited team members","Advanced analytics","Priority support"]},{name:"Scale",price:annual ? "₹3,999" : "₹4,799",features:["Custom permissions","Dedicated success manager","SLA support"]}];
  return <div className="space-y-4"><div className="flex items-center justify-between"><p className="text-xs text-foreground-secondary">Choose a billing period</p><Switch checked={annual} onChange={setAnnual} label="Annual billing" /></div><div className="grid gap-3 md:grid-cols-3">{plans.map((plan, i) => <Card key={plan.name} variant={i === 1 ? "elevated" : "subtle"}><p className="text-xs font-semibold">{plan.name}</p><p className="mt-3 text-2xl font-semibold">{plan.price}<span className="text-xs font-normal text-foreground-secondary"> /mo</span></p><p className="mt-1 text-[10px] text-foreground-tertiary">per workspace</p><ul className="my-4 space-y-2">{plan.features.map((feature) => <li key={feature} className="flex gap-2 text-[11px] text-foreground-secondary"><span className="material-symbols-rounded text-sm text-success">check</span>{feature}</li>)}</ul><Button className="w-full" size="sm" variant={i === 1 ? "primary" : "outline"}>Choose {plan.name}</Button></Card>)}</div></div>;
}

function SupportInbox() {
  const [filter, setFilter] = useState("open");
  const tickets = [{id:"#4821",subject:"Unable to update billing details",person:"Maya Sharma",status:"Open",time:"12 min ago"},{id:"#4819",subject:"Need help with team permissions",person:"Aarav Mehta",status:"Pending",time:"1 hour ago"},{id:"#4815",subject:"Invoice download issue",person:"Ishita Rao",status:"Resolved",time:"Yesterday"}];
  const filtered = tickets.filter((ticket) => filter === "all" || ticket.status.toLowerCase() === filter);
  return <div className="space-y-3"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-semibold">Support requests</p><Select label="Ticket status" hideLabel value={filter} onChange={(e) => setFilter(e.target.value)} options={[{label:"Open",value:"open"},{label:"Pending",value:"pending"},{label:"Resolved",value:"resolved"},{label:"All tickets",value:"all"}]} /></div><div className="divide-y divide-border rounded-lg border border-border">{filtered.map((ticket) => <div key={ticket.id} className="flex flex-wrap items-center justify-between gap-3 p-3"><div><p className="text-xs font-medium">{ticket.subject}</p><p className="mt-1 text-[11px] text-foreground-secondary">{ticket.id} · {ticket.person} · {ticket.time}</p></div><Badge tone={ticket.status === "Open" ? "warning" : ticket.status === "Resolved" ? "success" : "neutral"}>{ticket.status}</Badge></div>)}{!filtered.length && <p className="p-5 text-center text-xs text-foreground-secondary">No tickets in this view.</p>}</div></div>;
}

function ApprovalWorkflow() {
  const [status, setStatus] = useState("Pending review");
  return <div className="space-y-4"><Card variant="subtle"><div className="flex items-start justify-between gap-3"><div><p className="text-xs font-semibold">Purchase request · PR-1048</p><p className="mt-1 text-[11px] text-foreground-secondary">Submitted by Maya Sharma · 23 Dec 2026</p></div><Badge tone={status === "Approved" ? "success" : status === "Rejected" ? "danger" : "warning"}>{status}</Badge></div><div className="mt-4 grid grid-cols-2 gap-3"><div><p className="text-[10px] text-foreground-tertiary">Requested amount</p><p className="mt-1 text-lg font-semibold">₹48,500</p></div><div><p className="text-[10px] text-foreground-tertiary">Department</p><p className="mt-1 text-sm font-medium">Operations</p></div></div></Card><div className="flex flex-wrap gap-2"><Button size="sm" onClick={() => setStatus("Approved")} disabled={status === "Approved"}>Approve request</Button><Button size="sm" variant="outline" onClick={() => setStatus("Rejected")} disabled={status === "Rejected"}>Reject</Button><Button size="sm" variant="ghost" onClick={() => setStatus("Pending review")}>Reset</Button></div></div>;
}

function FileUploadFlow() {
  const [files, setFiles] = useState<string[]>([]);
  return <div className="space-y-3"><label className="flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-border px-5 py-8 text-center hover:bg-surface-muted"><span className="material-symbols-rounded text-2xl text-foreground-secondary">upload_file</span><span className="mt-2 text-xs font-medium">Choose files to upload</span><span className="mt-1 text-[11px] text-foreground-secondary">PDF, PNG or JPG · up to 10 MB</span><input className="sr-only" type="file" multiple accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => setFiles((current) => [...current, ...Array.from(e.target.files ?? []).map((file) => file.name)])} /></label>{files.map((file, index) => <div key={file + index} className="flex items-center justify-between rounded-md border border-border px-3 py-2"><span className="truncate text-xs">{file}</span><button type="button" aria-label={"Remove " + file} onClick={() => setFiles((items) => items.filter((_, i) => i !== index))} className="text-foreground-tertiary hover:text-danger"><span className="material-symbols-rounded text-base">close</span></button></div>)}</div>;
}

function ActivityFeed() {
  const entries = [{icon:"person_add",title:"Maya joined the workspace",detail:"Team · 10 minutes ago"},{icon:"edit",title:"Project brief was updated",detail:"Website redesign · 1 hour ago"},{icon:"task_alt",title:"Homepage review completed",detail:"Website redesign · Yesterday"},{icon:"payments",title:"Invoice #INV-2048 was paid",detail:"Billing · Yesterday"}];
  return <ol className="space-y-4">{entries.map((entry, index) => <li key={entry.title} className="flex gap-3"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-muted"><span className="material-symbols-rounded text-base text-foreground-secondary">{entry.icon}</span></span><div className="min-w-0 flex-1"><p className="text-xs font-medium">{entry.title}</p><p className="mt-1 text-[11px] text-foreground-secondary">{entry.detail}</p></div>{index === 0 && <Badge tone="info">New</Badge>}</li>)}</ol>;
}

function ProfileSummary() {
  const [following, setFollowing] = useState(false);
  return <Card padding="md"><div className="flex items-start gap-4"><div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">AM</div><div className="min-w-0 flex-1"><h3 className="text-sm font-semibold">Alex Morgan</h3><p className="mt-1 text-xs text-foreground-secondary">Product designer · Design team</p><p className="mt-2 text-[11px] text-foreground-tertiary">San Francisco, CA · Joined March 2024</p></div><Button size="sm" variant={following ? "outline" : "primary"} onClick={() => setFollowing((v) => !v)}>{following ? "Following" : "Follow"}</Button></div><div className="mt-5 grid grid-cols-3 border-t border-border pt-4 text-center"><div><p className="text-lg font-semibold">24</p><p className="text-[10px] text-foreground-secondary">Projects</p></div><div><p className="text-lg font-semibold">1.8k</p><p className="text-[10px] text-foreground-secondary">Followers</p></div><div><p className="text-lg font-semibold">12</p><p className="text-[10px] text-foreground-secondary">Teams</p></div></div></Card>;
}

export function AdditionalPatterns() {
  return <div className="space-y-5">
    <PatternFrame id="checkout-flow" title="Multi-step checkout" description="A progressive checkout with delivery, payment and review steps."><CheckoutFlow /></PatternFrame>
    <PatternFrame id="onboarding-checklist" title="Product onboarding checklist" description="Help new users reach their first meaningful outcome with guided setup tasks."><OnboardingFlow /></PatternFrame>
    <PatternFrame id="pricing-comparison" title="Pricing comparison" description="Compare tiers, billing periods and included capabilities."><PricingComparison /></PatternFrame>
    <PatternFrame id="support-inbox" title="Support inbox" description="A filtered ticket queue with status and requester context."><SupportInbox /></PatternFrame>
    <PatternFrame id="approval-workflow" title="Approval workflow" description="Review a request and move it through an explicit approval state."><ApprovalWorkflow /></PatternFrame>
    <PatternFrame id="file-upload" title="File upload" description="Select multiple files, review the upload queue and remove items."><FileUploadFlow /></PatternFrame>
    <PatternFrame id="activity-feed" title="Activity feed" description="A chronological stream of meaningful events and system updates."><ActivityFeed /></PatternFrame>
    <PatternFrame id="profile-summary" title="Profile summary" description="A reusable profile header with identity, metadata and follow action."><ProfileSummary /></PatternFrame>
  </div>;
}
