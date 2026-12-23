import { useState, type ReactNode } from "react";
import { ThemeProvider, useTheme, type Appearance } from "./providers/ThemeProvider";
import { Button } from "./components/ui/Button";
import { Skeleton } from "./components/ui/Skeleton";
import { Alert, Avatar, Badge, Checkbox, Input, RadioGroup, Select, Switch, Textarea, Tooltip } from "./components/ui";
import { Accordion, Breadcrumbs, Card, Dialog, DropdownMenu, EmptyState, Pagination, Progress, Separator, Spinner, Table, Tabs, Toast } from "./components/ui/Advanced";

const navigation = [
  { label: "Overview", icon: "space_dashboard", id: "overview" },
  { label: "Branding", icon: "palette", id: "branding" },
  { label: "Foundations", icon: "tune", id: "foundations" },
  { label: "Design tokens", icon: "token", id: "tokens" },
  { label: "Components", icon: "widgets", id: "components" },
  { label: "Patterns", icon: "dashboard_customize", id: "patterns" },
  { label: "Guidelines", icon: "menu_book", id: "guidelines" },
  { label: "Developer resources", icon: "code", id: "developers" },
];

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span aria-hidden="true" className={`material-symbols-rounded ${className}`}>{name}</span>;
}

function App() {
  return <ThemeProvider><AppContent /></ThemeProvider>;
}

function AppContent() {
  const { appearance, setAppearance, brand, setBrand } = useTheme();
  const [active, setActive] = useState("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [demoEnabled, setDemoEnabled] = useState(true);
  const [demoChoice, setDemoChoice] = useState("standard");
  const [demoConsent, setDemoConsent] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [demoPage, setDemoPage] = useState(2);
  const [activeComponent, setActiveComponent] = useState("button");

  const goTo = (id: string) => {
    setActive(id);
    setMobileNavOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-border bg-surface transition-transform lg:translate-x-0 ${mobileNavOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[68px] items-center gap-3 border-b border-border px-5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-on-primary">
            <Icon name="deployed_code" className="text-[19px]" />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-tight">Vikram Design System</div>
            <div className="text-[11px] text-foreground-secondary">Documentation portal</div>
          </div>
          <button className="ml-auto rounded-md p-1 text-foreground-secondary hover:bg-surface-muted lg:hidden" onClick={() => setMobileNavOpen(false)} aria-label="Close navigation">
            <Icon name="close" />
          </button>
        </div>

        <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-3 py-5">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground-tertiary">Workspace</p>
          <div className="space-y-1">
            {navigation.map((item) => (
              <button key={item.id} onClick={() => goTo(item.id)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition-colors ${active === item.id ? "bg-surface-subtle text-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>
                <Icon name={item.icon} className="text-[19px]" />
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-8 rounded-xl border border-border bg-surface-muted p-3">
            <div className="flex items-center gap-2 text-xs font-semibold"><Icon name="layers" /> Shared foundation</div>
            <p className="mt-2 text-[11px] leading-relaxed text-foreground-secondary">One component system. Independent product identities.</p>
          </div>
        </nav>

        <div className="border-t border-border p-4">
          <div className="flex items-center justify-between text-[11px] text-foreground-secondary">
            <span>Design system</span><span className="font-mono">v0.1.0</span>
          </div>
        </div>
      </aside>

      {mobileNavOpen && <button aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setMobileNavOpen(false)} />}

      <div className="min-h-screen lg:pl-[260px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl sm:px-7">
          <div className="flex items-center gap-3">
            <button className="rounded-lg border border-border p-2 lg:hidden" onClick={() => setMobileNavOpen(true)} aria-label="Open navigation"><Icon name="menu" /></button>
            <div className="hidden items-center gap-2 text-xs text-foreground-secondary sm:flex">
              <span>Design system</span><Icon name="chevron_right" className="text-sm" /><span className="font-medium text-foreground">{navigation.find((item) => item.id === active)?.label ?? "Overview"}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label className="sr-only" htmlFor="brand-select">Preview product brand</label>
            <select id="brand-select" value={brand} onChange={(event) => setBrand(event.target.value)} className="h-9 max-w-[130px] rounded-lg border border-border bg-surface px-2 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-focus">
              <option value="default">Default brand</option><option value="ocean">Ocean preview</option><option value="forest">Forest preview</option>
            </select>
            <label className="sr-only" htmlFor="appearance-select">Appearance</label>
            <div className="flex h-9 items-center gap-1 rounded-lg border border-border bg-surface p-1">
              {(["light", "dark", "system"] as Appearance[]).map((mode) => (
                <button key={mode} aria-label={`${mode} appearance`} aria-pressed={appearance === mode} onClick={() => setAppearance(mode)} className={`flex size-7 items-center justify-center rounded-md transition-colors ${appearance === mode ? "bg-surface-subtle text-foreground" : "text-foreground-tertiary hover:text-foreground"}`}>
                  <Icon name={mode === "light" ? "light_mode" : mode === "dark" ? "dark_mode" : "desktop_windows"} className="text-[17px]" />
                </button>
              ))}
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-7 lg:px-10">
          <section id="overview" className="scroll-mt-24">
            <div className="flex flex-col justify-between gap-5 border-b border-border pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium text-foreground-secondary"><span className="size-1.5 rounded-full bg-success" /> Foundation workspace <span className="text-foreground-tertiary">/</span> v0.1.0</div>
                <h1 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">One system. Every product.</h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-foreground-secondary">A shared foundation for product branding, design tokens and production-ready components — built to scale across the ecosystem.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => goTo("foundations")}><Icon name="palette" className="text-base" /> Explore foundations</Button>
                <Button onClick={() => goTo("components")}><Icon name="widgets" className="text-base" /> Browse components</Button>
              </div>
            </div>

            <div className="grid gap-3 py-6 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: "Shared foundation", value: "One", detail: "Reusable across products", icon: "deployed_code" },
                { label: "Appearance modes", value: "3", detail: "Light · Dark · System", icon: "contrast" },
                { label: "Styling approach", value: "Tailwind", detail: "CSS variables for tokens", icon: "code" },
                { label: "Component status", value: "Building", detail: "Foundation primitives first", icon: "construction" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-border bg-surface p-4">
                  <div className="flex items-center justify-between text-xs text-foreground-secondary"><span>{stat.label}</span><Icon name={stat.icon} className="text-lg" /></div>
                  <div className="mt-4 text-2xl font-semibold tracking-tight">{stat.value}</div>
                  <p className="mt-1 text-xs text-foreground-secondary">{stat.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="branding" className="scroll-mt-24 border-t border-border py-8">
            <SectionHeading eyebrow="Identity" title="Branding" description="A product can have its own visual identity while sharing the same component foundation." />
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-xl border border-border bg-surface p-5">
                <p className="text-xs font-semibold">Brand preview</p>
                <p className="mt-1 text-xs text-foreground-secondary">Switch product themes from the top bar.</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary text-on-primary"><Icon name="deployed_code" /></div>
                  <div><div className="font-semibold">Your product</div><div className="text-xs text-foreground-secondary">Independent brand identity</div></div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2"><span className="rounded-md bg-primary px-3 py-2 text-xs font-medium text-on-primary">Primary action</span><span className="rounded-md border border-border px-3 py-2 text-xs">Secondary action</span></div>
              </div>
              <div className="rounded-xl border border-border bg-surface p-5">
                <p className="text-xs font-semibold">Branding principles</p>
                <ul className="mt-4 space-y-3 text-sm text-foreground-secondary">
                  <li className="flex gap-2"><Icon name="check_circle" className="text-base text-success" /> Product-level brand color overrides</li>
                  <li className="flex gap-2"><Icon name="check_circle" className="text-base text-success" /> Shared semantic component tokens</li>
                  <li className="flex gap-2"><Icon name="check_circle" className="text-base text-success" /> Independent light and dark palettes</li>
                  <li className="flex gap-2"><Icon name="check_circle" className="text-base text-success" /> No product-specific component forks by default</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="foundations" className="scroll-mt-24 border-t border-border py-8">
            <SectionHeading eyebrow="Visual language" title="Foundations" description="A documented visual language: raw palettes feed semantic roles, while typography, spacing, shape and motion stay consistent across products." />

            <div className="space-y-4">
              <div className="rounded-xl border border-border bg-surface p-5">
                <div className="flex flex-wrap items-end justify-between gap-2"><div><h3 className="text-sm font-semibold">Color system</h3><p className="mt-1 text-xs text-foreground-secondary">Neutral base with semantic feedback and product brand accents.</p></div><span className="text-[11px] text-foreground-tertiary">Raw palette → semantic role → component</span></div>
                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                  <div><p className="mb-2 text-xs font-medium">Neutral scale</p><div className="grid grid-cols-11 overflow-hidden rounded-lg border border-border">{["#ffffff","#fafafa","#f4f4f5","#e4e4e7","#d4d4d8","#a1a1aa","#71717a","#52525b","#3f3f46","#27272a","#18181b"].map((color,i)=><div key={color} className="h-12" style={{background:color}} title={`Neutral ${i*100}`} />)}</div><div className="mt-2 flex justify-between text-[10px] text-foreground-tertiary"><span>0 / White</span><span>500</span><span>1000 / Black</span></div></div>
                  <div><p className="mb-2 text-xs font-medium">Semantic roles</p><div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{[["Primary","bg-primary"],["Success","bg-success"],["Warning","bg-warning"],["Danger","bg-danger"]].map(([name,cls])=><div key={name}><div className={`h-10 rounded-md ${cls}`} /><p className="mt-1.5 text-[11px] text-foreground-secondary">{name}</p></div>)}</div></div>
                </div>
                <div className="mt-5 grid gap-2 sm:grid-cols-3"><div className="rounded-lg border border-border p-3"><div className="h-8 rounded bg-background border border-border" /><p className="mt-2 text-xs font-medium">Background</p><p className="text-[11px] text-foreground-secondary">Page canvas</p></div><div className="rounded-lg border border-border p-3"><div className="h-8 rounded bg-surface-muted border border-border" /><p className="mt-2 text-xs font-medium">Surface</p><p className="text-[11px] text-foreground-secondary">Cards and controls</p></div><div className="rounded-lg border border-border p-3"><div className="h-8 rounded bg-primary" /><p className="mt-2 text-xs font-medium">Primary</p><p className="text-[11px] text-foreground-secondary">Actions and emphasis</p></div></div>
              </div>

              <div className="grid gap-4 xl:grid-cols-2">
                <div className="rounded-xl border border-border bg-surface p-5">
                  <h3 className="text-sm font-semibold">Typography</h3><p className="mt-1 text-xs text-foreground-secondary">DM Sans · functional, readable, consistent.</p>
                  <div className="mt-5 space-y-4"><div className="border-b border-border pb-3"><div className="text-3xl font-semibold tracking-tight">Display <span className="text-xs font-normal text-foreground-tertiary">32 / 40 · 600</span></div></div><div className="border-b border-border pb-3"><div className="text-2xl font-semibold tracking-tight">Heading 1 <span className="text-xs font-normal text-foreground-tertiary">24 / 32 · 600</span></div></div><div className="border-b border-border pb-3"><div className="text-lg font-semibold">Heading 2 <span className="text-xs font-normal text-foreground-tertiary">18 / 28 · 600</span></div></div><div className="text-sm leading-6">Body text · 14 / 24 · 400 <span className="text-xs text-foreground-tertiary">— supporting information</span></div><div className="text-xs text-foreground-secondary">Caption · 12 / 16 · 400</div><div className="font-mono text-xs">Code · 12 / 20 · Mono</div></div>
                </div>
                <div className="rounded-xl border border-border bg-surface p-5">
                  <h3 className="text-sm font-semibold">Iconography</h3><p className="mt-1 text-xs text-foreground-secondary">Google Material Symbols Rounded · consistent optical weight.</p>
                  <div className="mt-5 grid grid-cols-4 gap-3">{["home","search","settings","person","notifications","calendar_month","inventory_2","analytics"].map((name)=><div key={name} className="flex flex-col items-center gap-2 rounded-lg border border-border p-3"><Icon name={name} className="text-2xl text-foreground-secondary" /><span className="text-[10px] text-foreground-tertiary">{name}</span></div>)}</div>
                  <p className="mt-3 text-[11px] text-foreground-tertiary">Use icons to clarify actions or status; avoid decorative icon clutter.</p>
                </div>
              </div>

              <div className="grid gap-4 xl:grid-cols-3">
                <div className="rounded-xl border border-border bg-surface p-5"><h3 className="text-sm font-semibold">Spacing scale</h3><p className="mt-1 text-xs text-foreground-secondary">4px base unit</p><div className="mt-4 space-y-3">{[1,2,3,4,6,8,12].map((n)=><div key={n} className="flex items-center gap-3"><span className="w-7 font-mono text-[11px] text-foreground-tertiary">{n*4}</span><div className="h-3 rounded-sm bg-primary" style={{width:`${n*4}px`}} /><span className="text-[10px] text-foreground-tertiary">{n} unit{n>1?"s":""}</span></div>)}</div></div>
                <div className="rounded-xl border border-border bg-surface p-5"><h3 className="text-sm font-semibold">Shape & radius</h3><p className="mt-1 text-xs text-foreground-secondary">Purposeful, restrained corner treatment.</p><div className="mt-5 grid grid-cols-2 gap-3">{[["Small","4px","4px"],["Control","8px","8px"],["Card","12px","12px"],["Pill","999px","999px"]].map(([name,val,r])=><div key={name} className="flex items-center gap-3"><div className="size-11 border-2 border-primary bg-surface-muted" style={{borderRadius:r}} /><div><p className="text-xs font-medium">{name}</p><p className="text-[10px] text-foreground-tertiary">{val}</p></div></div>)}</div></div>
                <div className="rounded-xl border border-border bg-surface p-5"><h3 className="text-sm font-semibold">Elevation</h3><p className="mt-1 text-xs text-foreground-secondary">Depth communicates hierarchy, not decoration.</p><div className="mt-5 grid grid-cols-3 gap-3">{[["Flat","none"],["Raised","0 2px 8px rgb(0 0 0 / 8%)"],["Overlay","0 12px 32px rgb(0 0 0 / 14%)"]].map(([name,shadow])=><div key={name} className="flex h-16 items-center justify-center rounded-lg border border-border bg-surface text-[11px] text-foreground-secondary" style={{boxShadow:shadow}}>{name}</div>)}</div></div>
              </div>

              <div className="rounded-xl border border-border bg-surface p-5"><h3 className="text-sm font-semibold">Motion</h3><p className="mt-1 text-xs text-foreground-secondary">Short, purposeful transitions. Respect reduced-motion preferences.</p><div className="mt-4 grid gap-3 sm:grid-cols-3">{[["Fast","120ms","Micro feedback"],["Base","200ms","Standard transitions"],["Slow","300ms","Large surface changes"]].map(([name,time,desc])=><div key={name} className="rounded-lg bg-surface-muted p-3"><p className="text-xs font-semibold">{name} <span className="ml-1 font-mono font-normal text-foreground-tertiary">{time}</span></p><p className="mt-1 text-[11px] text-foreground-secondary">{desc}</p></div>)}</div></div>
            </div>
          </section>

          <section id="tokens" className="scroll-mt-24 border-t border-border py-8">
            <SectionHeading eyebrow="System layer" title="Design tokens" description="Semantic CSS variables map into Tailwind utilities. Products override tokens rather than rewriting component styles." />
            <div className="overflow-hidden rounded-xl border border-border bg-surface">
              {[
                ["--ds-primary", "Primary action and emphasis", "var(--ds-primary)"],
                ["--ds-background", "Application canvas", "var(--ds-background)"],
                ["--ds-surface", "Cards, panels and controls", "var(--ds-surface)"],
                ["--ds-foreground", "Primary text", "var(--ds-foreground)"],
                ["--ds-border", "Dividers and component outlines", "var(--ds-border)"],
              ].map(([token, description, value]) => <div key={token} className="flex flex-col gap-2 border-b border-border p-3 last:border-0 sm:flex-row sm:items-center"><code className="w-48 text-xs font-medium text-foreground">{token}</code><span className="flex-1 text-xs text-foreground-secondary">{description}</span><span className="flex items-center gap-2 text-[11px] text-foreground-tertiary"><span className="size-4 rounded border border-border" style={{ background: value }} /> Theme-aware</span></div>)}
            </div>
          </section>

          <section id="components" className="scroll-mt-24 border-t border-border py-8">
            <SectionHeading eyebrow="Reusable library" title="Components" description="Browse the shared component library. Select any component from the index to jump directly to its live example and implementation notes." />
            <div className="grid items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
              <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto rounded-xl border border-border bg-surface p-3" aria-label="Component navigation">
                <div className="flex items-center justify-between px-2 pb-3"><span className="text-xs font-semibold">All components</span><span className="rounded-md bg-surface-muted px-2 py-0.5 text-[10px] text-foreground-secondary">25</span></div>
                
                {[
                  { title: "Actions", items: [["Button","button"]] },
                  { title: "Forms", items: [["Input","input"],["Textarea","textarea"],["Select","select"],["Checkbox","checkbox"],["Radio group","radio-group"],["Switch","switch"]] },
                  { title: "Feedback", items: [["Badge","badge"],["Alert","alert"],["Tooltip","tooltip"],["Avatar","avatar"],["Toast","toast"],["Skeleton","skeleton"]] },
                  { title: "Navigation", items: [["Tabs","tabs"],["Accordion","accordion"],["Breadcrumbs","breadcrumbs"],["Pagination","pagination"]] },
                  { title: "Overlay", items: [["Dialog","dialog"],["Dropdown menu","dropdown-menu"]] },
                  { title: "Data display", items: [["Table","table"]] },
                  { title: "Layout", items: [["Card","card"],["Separator","separator"],["Empty state","empty-state"]] },
                  { title: "Loading", items: [["Spinner","spinner"],["Progress","progress"]] },
                ].map((group) => <div key={group.title} className="mb-4 last:mb-0"><p className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">{group.title}</p><div className="space-y-0.5">{group.items.map(([label,id]) => <button key={id} type="button" onClick={() => { setActiveComponent(id); document.getElementById("component-"+id)?.scrollIntoView({behavior:"smooth",block:"start"}); }} aria-current={activeComponent === id ? "location" : undefined} className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs transition-colors ${activeComponent === id ? "bg-surface-subtle font-semibold text-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}><span>{label}</span>{activeComponent === id && <Icon name="arrow_forward" className="text-sm" />}</button>)}</div></div>)}
              </aside>

              <div className="min-w-0 space-y-8">
                <div>
                  <div className="mb-4 flex items-center justify-between"><h3 className="text-sm font-semibold">Actions & form controls</h3><span className="text-[10px] text-foreground-tertiary">7 components</span></div>
                  <div className="grid gap-4 xl:grid-cols-2">
                    <ComponentCard id="button" title="Button" description="Triggers an action or submits a form. Includes four visual variants and three sizes."><div className="flex flex-wrap gap-2"><Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button><Button disabled>Disabled</Button></div><div className="mt-4 flex flex-wrap gap-2"><Button size="sm">Small</Button><Button size="md">Medium</Button><Button size="lg">Large</Button></div><CodeExample>{'<Button variant="primary" size="md">Save</Button>'}</CodeExample></ComponentCard>
                    <ComponentCard id="input" title="Input" description="Single-line field with label, helper text, validation and disabled states."><div className="grid gap-3 sm:grid-cols-2"><Input label="Full name" defaultValue="Vikram Singh" /><Input label="Email" type="email" placeholder="name@example.com" helperText="Used for account updates." /><Input label="Invalid field" defaultValue="wrong" error="Enter a valid email." /><Input label="Disabled" defaultValue="Not editable" disabled /></div><CodeExample>{'<Input label="Email" type="email" helperText="Account email" />'}</CodeExample></ComponentCard>
                    <ComponentCard id="textarea" title="Textarea" description="Multi-line text entry for longer descriptions and messages."><Textarea label="Description" placeholder="Write a short description…" helperText="Keep it clear and concise." /><CodeExample>{'<Textarea label="Description" rows={4} />'}</CodeExample></ComponentCard>
                    <ComponentCard id="select" title="Select" description="Native select control with consistent field states and option support."><Select label="Account type" defaultValue="business" options={[{label:"Personal",value:"personal"},{label:"Business",value:"business"},{label:"Enterprise",value:"enterprise"}]} /><CodeExample>{'<Select label="Account type" options={options} />'}</CodeExample></ComponentCard>
                    <ComponentCard id="checkbox" title="Checkbox" description="A native checkbox for independent choices and consent."><Checkbox checked={demoConsent} onChange={(event) => setDemoConsent(event.currentTarget.checked)} label="Accept terms" description="You agree to the service terms." /><CodeExample>{'<Checkbox label="Accept terms" checked={accepted} onChange={setAccepted} />'}</CodeExample></ComponentCard>
                    <ComponentCard id="radio-group" title="Radio group" description="A fieldset-based group for mutually exclusive choices."><RadioGroup label="Plan" name="component-plan" value={demoChoice} onChange={setDemoChoice} options={[{label:"Starter",value:"starter"},{label:"Standard",value:"standard"},{label:"Enterprise",value:"enterprise",disabled:true}]} orientation="horizontal" /><CodeExample>{'<RadioGroup name="plan" options={plans} value={plan} onChange={setPlan} />'}</CodeExample></ComponentCard>
                    <ComponentCard id="switch" title="Switch" description="A binary setting with switch semantics and an accessible label."><Switch checked={demoEnabled} onChange={setDemoEnabled} label="Product updates" description="Receive important announcements." /><p className="mt-3 text-xs text-foreground-secondary">Current state: {demoEnabled ? "On" : "Off"}</p><CodeExample>{'<Switch checked={enabled} onChange={setEnabled} label="Product updates" />'}</CodeExample></ComponentCard>
                  </div>
                </div>

                <div>
                  <div className="mb-4 flex items-center justify-between"><h3 className="text-sm font-semibold">Feedback & status</h3><span className="text-[10px] text-foreground-tertiary">6 components</span></div>
                  <div className="grid gap-4 xl:grid-cols-2">
                    <ComponentCard id="badge" title="Badge" description="Compact status labels for categorisation and state."><div className="flex flex-wrap gap-2"><Badge>Neutral</Badge><Badge tone="success">Success</Badge><Badge tone="warning">Pending</Badge><Badge tone="danger">Failed</Badge><Badge tone="info">Information</Badge></div><CodeExample>{'<Badge tone="success">Active</Badge>'}</CodeExample></ComponentCard>
                    <ComponentCard id="alert" title="Alert" description="Inline messages for important information, warnings and errors."><div className="space-y-2"><Alert tone="success" title="Saved">Your changes are saved.</Alert><Alert tone="warning" title="Review required">Some details need attention.</Alert><Alert tone="danger" title="Unable to save">Check the highlighted fields.</Alert></div><CodeExample>{'<Alert tone="info" title="Heads up">Message</Alert>'}</CodeExample></ComponentCard>
                    <ComponentCard id="tooltip" title="Tooltip" description="Short contextual hints shown on hover and keyboard focus."><Tooltip content="Additional context for this action"><Button variant="outline"><Icon name="info" /> Hover or focus</Button></Tooltip><CodeExample>{'<Tooltip content="Helpful hint"><Button>Help</Button></Tooltip>'}</CodeExample></ComponentCard>
                    <ComponentCard id="avatar" title="Avatar" description="Represents a person or team using an image or initials fallback."><div className="flex items-center gap-3"><Avatar name="Vikram Singh" size="sm" /><Avatar name="Aarav Mehta" /><Avatar name="Design Team" size="lg" /></div><CodeExample>{'<Avatar name="Vikram Singh" size="md" />'}</CodeExample></ComponentCard>
                    <ComponentCard id="toast" title="Toast" description="A concise, non-blocking status message. The host controls when it appears and disappears."><Toast title="Changes saved" message="Your settings have been updated." /><CodeExample>{'<Toast title="Saved" message="Your changes are saved." />'}</CodeExample></ComponentCard>
                    <ComponentCard id="skeleton" title="Skeleton" description="Loading placeholders that preserve the shape of upcoming content."><div className="flex items-center gap-3"><Skeleton className="size-10 rounded-full" /><div className="flex-1"><Skeleton className="h-3 w-28" /><Skeleton className="mt-2 h-2.5 w-20" /></div></div><div className="mt-4 space-y-2"><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-4/5" /><Skeleton className="h-3 w-2/3" /></div><CodeExample>{'<Skeleton className="h-4 w-32" />'}</CodeExample></ComponentCard>
                  </div>
                </div>

                <div>
                  <div className="mb-4 flex items-center justify-between"><h3 className="text-sm font-semibold">Navigation & overlays</h3><span className="text-[10px] text-foreground-tertiary">6 components</span></div>
                  <div className="grid gap-4 xl:grid-cols-2">
                    <ComponentCard id="tabs" title="Tabs" description="Switches between related views with arrow-key navigation."><Tabs value={activeTab} onChange={setActiveTab} tabs={[{label:"Profile",value:"profile",content:"Profile settings and personal details."},{label:"Security",value:"security",content:"Password and sign-in preferences."},{label:"Billing",value:"billing",content:"Invoices and payment details."}]} /><CodeExample>{'<Tabs tabs={tabs} value={activeTab} onChange={setActiveTab} />'}</CodeExample></ComponentCard>
                    <ComponentCard id="accordion" title="Accordion" description="Expandable content sections using native disclosure behaviour."><Accordion items={[{title:"What is a design system?",content:"A shared set of foundations, components and usage guidance."},{title:"Can products use their own brand?",content:"Yes. Product themes override semantic tokens without forking components."}]} /><CodeExample>{'<Accordion items={items} />'}</CodeExample></ComponentCard>
                    <ComponentCard id="breadcrumbs" title="Breadcrumbs" description="Shows the current page location within a hierarchy."><Breadcrumbs items={[{label:"Workspace",href:"#overview"},{label:"Settings",href:"#components"},{label:"Profile"}]} /><CodeExample>{'<Breadcrumbs items={items} />'}</CodeExample></ComponentCard>
                    <ComponentCard id="pagination" title="Pagination" description="Moves through a paged collection and announces the current page."><Pagination page={demoPage} totalPages={8} onChange={setDemoPage} /><CodeExample>{'<Pagination page={page} totalPages={8} onChange={setPage} />'}</CodeExample></ComponentCard>
                    <ComponentCard id="dialog" title="Dialog" description="Native modal dialog with Escape handling and browser-managed focus behaviour."><Button onClick={() => setDialogOpen(true)}>Open dialog</Button><Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Confirm changes" description="Review before continuing."><p className="text-xs leading-5 text-foreground-secondary">This is a modal dialog preview using the native dialog element.</p><div className="mt-5 flex justify-end gap-2"><Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button><Button onClick={() => setDialogOpen(false)}>Confirm</Button></div></Dialog><CodeExample>{'<Dialog open={open} onClose={close} title="Confirm">…</Dialog>'}</CodeExample></ComponentCard>
                    <ComponentCard id="dropdown-menu" title="Dropdown menu" description="A compact action list using native disclosure and keyboard tab navigation."><DropdownMenu label="Actions" items={[{label:"Edit details"},{label:"Duplicate"},{label:"Delete",destructive:true}]}/><CodeExample>{'<DropdownMenu label="Actions" items={menuItems} />'}</CodeExample></ComponentCard>
                  </div>
                </div>


                <div>
                  <div className="mb-4 flex items-center justify-between"><h3 className="text-sm font-semibold">Layout</h3><span className="text-[10px] text-foreground-tertiary">3 components</span></div>
                  <div className="grid gap-4 xl:grid-cols-2">
                    <ComponentCard id="card" title="Card" description="A flexible surface container with consistent border, elevation and padding options."><div className="grid gap-3 sm:grid-cols-3"><Card padding="sm"><p className="text-xs font-semibold">Default</p><p className="mt-1 text-[11px] text-foreground-secondary">Standard surface</p></Card><Card variant="subtle" padding="sm"><p className="text-xs font-semibold">Subtle</p><p className="mt-1 text-[11px] text-foreground-secondary">Muted surface</p></Card><Card variant="elevated" padding="sm"><p className="text-xs font-semibold">Elevated</p><p className="mt-1 text-[11px] text-foreground-secondary">Raised surface</p></Card></div><CodeExample>{'<Card variant="default" padding="md">Content</Card>'}</CodeExample></ComponentCard>
                    <ComponentCard id="separator" title="Separator" description="A low-emphasis divider that separates related content horizontally or vertically."><div className="space-y-3"><p className="text-xs">Account details</p><Separator /><div className="flex h-8 items-center gap-3"><span className="text-xs">Profile</span><Separator orientation="vertical" /><span className="text-xs">Security</span><Separator orientation="vertical" /><span className="text-xs">Billing</span></div></div><CodeExample>{'<Separator />'}</CodeExample></ComponentCard>
                    <ComponentCard id="empty-state" title="Empty state" description="Explains why a content area is empty and provides a clear next action."><EmptyState icon="inventory_2" title="No products yet" description="Add your first product to start building your catalogue." action={<Button size="sm">Add product</Button>} /><CodeExample>{'<EmptyState title="No results" description="Try another search." />'}</CodeExample></ComponentCard>
                  </div>
                </div>

                <div>
                  <div className="mb-4 flex items-center justify-between"><h3 className="text-sm font-semibold">Loading & progress</h3><span className="text-[10px] text-foreground-tertiary">2 components</span></div>
                  <div className="grid gap-4 xl:grid-cols-2">
                    <ComponentCard id="spinner" title="Spinner" description="Indeterminate loading feedback for short operations. Respects reduced-motion preferences."><div className="flex items-center gap-5"><div className="flex items-center gap-2"><Spinner size="sm" /><span className="text-xs text-foreground-secondary">Small</span></div><div className="flex items-center gap-2"><Spinner /><span className="text-xs text-foreground-secondary">Medium</span></div><div className="flex items-center gap-2"><Spinner size="lg" /><span className="text-xs text-foreground-secondary">Large</span></div></div><CodeExample>{'<Spinner size="md" label="Saving" />'}</CodeExample></ComponentCard>
                    <ComponentCard id="progress" title="Progress" description="Communicates measurable completion with an accessible progressbar role."><div className="space-y-4"><Progress value={68} label="Uploading files" /><Progress value={100} label="Setup complete" /><Progress value={3} max={5} label="Step 3 of 5" /></div><CodeExample>{'<Progress value={68} label="Uploading files" />'}</CodeExample></ComponentCard>
                  </div>
                </div>

                <div>
                  <div className="mb-4 flex items-center justify-between"><h3 className="text-sm font-semibold">Data display</h3><span className="text-[10px] text-foreground-tertiary">1 component</span></div>
                  <ComponentCard id="table" title="Table" description="Semantic data table with scoped column headers and responsive horizontal overflow."><Table columns={[{key:"name",label:"Component"},{key:"status",label:"Status"},{key:"version",label:"Version"}]} rows={[{name:"Button",status:"Available",version:"0.1.0"},{name:"Input",status:"Available",version:"0.1.0"},{name:"Dialog",status:"Available",version:"0.1.0"}]} /><CodeExample>{'<Table columns={columns} rows={rows} />'}</CodeExample></ComponentCard>
                </div>
              </div>
            </div>
          </section>

          <section id="patterns" className="scroll-mt-24 border-t border-border py-8">
            <SectionHeading eyebrow="Composed experiences" title="Patterns" description="Patterns combine primitives into repeatable product experiences." />
            <div className="grid gap-3 md:grid-cols-3">
              {[
                ["Forms & validation", "Input groups, helper text, errors and submission states", "dynamic_form"],
                ["Data management", "Search, filters, tables and pagination", "table_chart"],
                ["Feedback states", "Loading, empty, success and error experiences", "notifications_active"],
              ].map(([title, description, icon]) => <div key={title} className="rounded-xl border border-border bg-surface p-4"><Icon name={icon} className="text-xl text-foreground-secondary" /><h3 className="mt-4 text-sm font-semibold">{title}</h3><p className="mt-2 text-xs leading-5 text-foreground-secondary">{description}</p><span className="mt-4 inline-flex items-center gap-1 text-[11px] text-foreground-tertiary">Planned <Icon name="arrow_forward" className="text-xs" /></span></div>)}
            </div>
          </section>

          <section id="guidelines" className="scroll-mt-24 border-t border-border py-8">
            <SectionHeading eyebrow="Quality standards" title="Guidelines" description="Consistency includes accessibility, responsive behaviour and predictable component states." />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {["Keyboard accessibility", "Visible focus states", "Color contrast", "Reduced motion", "Responsive behaviour", "Loading and error states"].map((item) => <div key={item} className="flex items-center gap-2 rounded-lg border border-border bg-surface p-3 text-xs"><Icon name="verified" className="text-base text-success" />{item}</div>)}
            </div>
          </section>

          <section id="developers" className="scroll-mt-24 border-t border-border py-8">
            <SectionHeading eyebrow="Adoption" title="Developer resources" description="Shared components will be distributed as versioned packages with documented APIs and migration guidance." />
            <div className="rounded-xl border border-border bg-surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-sm font-semibold">Integration direction</h3><p className="mt-1 text-xs text-foreground-secondary">A shared package consumed by independent product applications.</p></div><span className="rounded-md bg-surface-muted px-2 py-1 text-[10px]">Planned</span></div>
              <pre className="mt-4 overflow-x-auto rounded-lg bg-surface-muted p-4 text-xs text-foreground-secondary"><code>{'import { Button } from "@vikram-design-system/components";\n\nexport function SaveAction() {\n  return <Button variant="primary">Save</Button>;\n}'}</code></pre>
            </div>
          </section>

          <footer className="border-t border-border py-6 text-xs text-foreground-tertiary">Vikram Design System <span className="px-2">·</span> Shared foundation for the product ecosystem</footer>
        </main>
      </div>
    </div>
  );
}

function ComponentCard({ id, title, description, children }: { id: string; title: string; description: string; children: ReactNode }) {
  return <article id={`component-${id}`} className="scroll-mt-28 rounded-xl border border-border bg-surface p-5"><div className="mb-4"><h4 className="text-sm font-semibold">{title}</h4><p className="mt-1 text-xs leading-5 text-foreground-secondary">{description}</p></div><div className="space-y-4">{children}</div></article>;
}

function CodeExample({ children }: { children: string }) {
  return <pre className="overflow-x-auto rounded-lg bg-surface-muted p-3 text-[11px] text-foreground-secondary"><code>{children}</code></pre>;
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="mb-5"><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground-tertiary">{eyebrow}</p><h2 className="mt-2 text-xl font-semibold tracking-tight">{title}</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">{description}</p></div>;
}

export default App;
