import { Card } from "../components/ui";
import { ArrowRight, Bell, Home, Search, Settings } from "lucide-react";

const sections = [
  { title: "Color", description: "Use semantic roles in components. Raw palette values stay inside theme definitions.", sample: "color" },
  { title: "Typography", description: "Roboto provides a familiar, highly legible interface voice. Use type roles and weight to establish hierarchy.", sample: "type" },
  { title: "Spacing & sizing", description: "A 4dp base unit creates a consistent rhythm across controls, surfaces and responsive layouts.", sample: "space" },
  { title: "Layout & breakpoints", description: "Use mobile-first layouts and content-width constraints. Breakpoints follow Tailwind defaults.", sample: "layout" },
  { title: "Iconography", description: "Lucide React. Keep icons optically consistent, pair meaningful icons with labels and hide decorative icons from assistive technology.", sample: "icons" },
  { title: "Shape & elevation", description: "Use tonal surfaces and shape to group related content. Reserve elevation for menus, dialogs and floating surfaces.", sample: "shape" },
  { title: "Motion", description: "Use fast, base and slow duration tokens for purposeful feedback. Respect reduced-motion preferences globally.", sample: "motion" },
  { title: "Content & localisation", description: "Allow long and translated content to wrap. Use logical CSS properties and locale-aware date, number and currency formatting in product-owned code.", sample: "content" },
];

const spacing = ["1", "2", "3", "4", "5", "6", "8", "10", "12"];
const typography = [
  { size: "12px · XS", className: "text-xs", sample: "Compact labels and supporting interface text." },
  { size: "14px · SM", className: "text-sm", sample: "Secondary content and compact controls." },
  { size: "16px · BASE", className: "text-base", sample: "Default body text and primary reading content." },
  { size: "18px · LG", className: "text-lg", sample: "Emphasised body text and lead descriptions." },
  { size: "20px · XL", className: "text-xl", sample: "Card headings and smaller section titles." },
  { size: "24px · 2XL", className: "text-2xl", sample: "Section headings and prominent content." },
  { size: "30px · 3XL", className: "text-3xl", sample: "Page subheadings." },
  { size: "36px · 4XL", className: "text-4xl", sample: "Page headings." },
  { size: "48px · 5XL", className: "text-5xl", sample: "Hero and display headings." },
];

export function FoundationsPage() {
  return (
    <div className="space-y-8">
      <header className="border-b border-border pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Material-inspired foundations</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Foundations</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">A Google-inspired foundation for clear, expressive and accessible product experiences. These shared roles are implemented as semantic tokens and responsive utilities.</p>
      </header>

      <section className="grid gap-3 sm:grid-cols-2">
        <Card padding="md">
          <h2 className="text-base font-semibold">Color roles</h2>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {[["Background","bg-background border"],["Surface","bg-surface border"],["Muted","bg-surface-muted"],["Subtle","bg-surface-subtle"],["Primary","bg-primary"],["Secondary","bg-secondary"],["Success","bg-success"],["Danger","bg-danger"]].map(([label, color]) => <div key={label}><div className={`h-10 rounded-md ${color}`} /><p className="mt-1.5 text-xs text-foreground-secondary">{label}</p></div>)}
          </div>
        </Card>
        <Card padding="md">
          <h2 className="text-base font-semibold">Text hierarchy</h2>
          <div className="mt-4 space-y-2">
            <p className="text-2xl font-semibold leading-tight">Page title</p>
            <p className="text-lg font-semibold">Section heading</p>
            <p className="text-sm">Body text for everyday content.</p>
            <p className="text-xs text-foreground-secondary">Secondary and supporting information.</p>
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground-tertiary">Overline label</p>
          </div>
        </Card>
      </section>

      <Card padding="md">
        <h2 className="text-base font-semibold">Typography scale</h2>
        <p className="mt-1 text-sm text-foreground-secondary">16px (1rem) is the default body size. Choose smaller or larger steps only when the content hierarchy and reading context call for them. 12px is the minimum.</p>
        <div className="mt-3 divide-y divide-border">
          {typography.map((item) => <div key={item.size} className="grid grid-cols-[88px_minmax(0,1fr)] items-center gap-3 py-3"><span className="text-xs font-medium tabular-nums text-foreground-secondary">{item.size}</span><p className={`${item.className} font-medium leading-snug`}>{item.sample}</p></div>)}
        </div>
      </Card>

      <Card padding="md">
        <h2 className="text-sm font-semibold">Spacing scale</h2>
        <p className="mt-1 text-sm text-foreground-secondary">A 4dp base unit keeps spacing predictable. Widths below are proportional to the token value.</p>
        <div className="mt-5 space-y-3">
          {spacing.map((step) => <div key={step} className="flex items-center gap-3"><code className="w-7 text-xs text-foreground-secondary">{step}</code><div className="h-3 rounded-sm bg-primary" style={{ width: `calc(${Number(step) * 4}px)` }} /><span className="text-xs text-foreground-tertiary">{Number(step) * 4}px</span></div>)}
        </div>
      </Card>

      <Card padding="md">
        <h2 className="text-sm font-semibold">Responsive breakpoints</h2>
        <p className="mt-1 text-xs text-foreground-secondary">Mobile-first viewport thresholds used by Tailwind CSS.</p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {[["sm","640px"],["md","768px"],["lg","1024px"],["xl","1280px"],["2xl","1536px"]].map(([name, value]) => <div key={name} className="rounded-lg border border-border p-3"><p className="text-xs font-semibold">{name}</p><p className="mt-1 font-mono text-xs text-foreground-secondary">{value}</p></div>)}
        </div>
      </Card>

      <section className="grid gap-3 sm:grid-cols-2">
        <Card padding="md">
          <h2 className="text-sm font-semibold">Shape & elevation</h2>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex size-14 items-center justify-center rounded border border-border bg-surface-muted text-xs text-foreground-secondary">XS</div>
            <div className="flex size-14 items-center justify-center rounded-lg border border-border bg-surface-muted text-xs text-foreground-secondary">LG</div>
            <div className="flex size-14 items-center justify-center rounded-2xl border border-border bg-surface-muted text-xs text-foreground-secondary">2XL</div>
            <div className="flex size-14 items-center justify-center rounded-full border border-border bg-surface-muted text-xs text-foreground-secondary">Full</div>
          </div>
          <div className="mt-5 flex gap-4"><div className="size-16 rounded-lg border border-border bg-surface" /><div className="size-16 rounded-lg bg-surface shadow-[var(--elevation-raised)]" /><div className="size-16 rounded-lg bg-surface shadow-[var(--elevation-overlay)]" /></div>
          <p className="mt-2 text-xs text-foreground-tertiary">Border · raised · overlay</p>
        </Card>
        <Card padding="md">
          <h2 className="text-sm font-semibold">Iconography & motion</h2>
          <div className="mt-4 flex items-center gap-5 text-foreground-secondary">
            {[Home,Search,Settings,Bell,ArrowRight].map((Icon,index) => <Icon key={index} className="size-5" aria-hidden="true" />)}
          </div>
          <p className="mt-3 text-xs leading-5 text-foreground-secondary">Use 16px, 20px or 24px icons. Decorative icons are hidden from assistive technology; icon-only controls need an accessible name.</p>
          <div className="mt-4 flex items-center gap-3"><span className="size-8 rounded-md bg-primary transition-transform duration-200 hover:scale-110" /><span className="text-xs text-foreground-secondary">120ms / 200ms / 300ms motion tokens</span></div>
        </Card>
      </section>

      <div className="space-y-2">
        <h2 className="text-sm font-semibold">Foundation rules</h2>
        <div className="divide-y divide-border rounded-xl border border-border">
          {sections.map((item, index) => <div key={item.title} className="grid gap-2 px-4 py-3 sm:grid-cols-[28px_180px_1fr]"><span className="font-mono text-xs text-foreground-tertiary">0{index + 1}</span><h3 className="text-xs font-semibold">{item.title}</h3><p className="text-xs leading-5 text-foreground-secondary">{item.description}</p></div>)}
        </div>
      </div>
    </div>
  );
}
