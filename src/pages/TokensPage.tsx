const groups = [
  { title: "Semantic color", tokens: ["--ds-background", "--ds-surface", "--ds-surface-muted", "--ds-surface-subtle", "--ds-foreground", "--ds-foreground-secondary", "--ds-foreground-tertiary", "--ds-border", "--ds-border-strong", "--ds-primary", "--ds-primary-hover", "--ds-on-primary", "--ds-secondary", "--ds-secondary-hover", "--ds-secondary-foreground", "--ds-focus", "--ds-success", "--ds-warning", "--ds-danger"] },
  { title: "Typography", tokens: ["--font-size-xs → 12px", "--font-size-sm → 14px", "--font-size-base → 16px", "--font-size-lg → 18px", "--font-size-xl → 20px", "--font-size-2xl → 24px", "--font-size-3xl → 30px", "--font-size-4xl → 36px", "--font-size-5xl → 48px", "--line-height-tight / snug / normal / relaxed", "--font-weight-regular / medium / semibold / bold"] },
  { title: "Spacing", tokens: ["--space-unit → 4px", "--space-1 → 4px", "--space-2 → 8px", "--space-3 → 12px", "--space-4 → 16px", "--space-5 → 20px", "--space-6 → 24px", "--space-8 → 32px", "--space-10 → 40px", "--space-12 → 48px", "--space-16 → 64px", "--space-20 → 80px", "--space-24 → 96px"] },
  { title: "Sizing & layout", tokens: ["--size-control-sm / md / lg → 32 / 40 / 48px", "--size-icon-sm / md / lg → 16 / 20 / 24px", "--size-content-sm → 640px", "--size-content-md → 768px", "--size-content-lg → 1024px", "--size-content-xl → 1280px", "--size-sidebar → 256px", "Tailwind breakpoints: sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536px"] },
  { title: "Shape", tokens: ["--ds-radius-xs → 2px", "--ds-radius-sm → 4px", "--ds-radius-md → 6px", "--ds-radius-lg → 8px", "--ds-radius-xl → 12px", "--ds-radius-2xl → 16px", "--ds-radius-full → 9999px", "--radius-control / card / pill"] },
  { title: "Motion & elevation", tokens: ["--duration-fast → 120ms", "--duration-base → 200ms", "--duration-slow → 300ms", "--elevation-raised", "--elevation-overlay", "Reduced motion is handled by the global prefers-reduced-motion rule."] },
  { title: "Layering", tokens: ["--z-base → 0", "--z-dropdown → 100", "--z-sticky → 200", "--z-overlay → 300", "--z-modal → 400", "--z-toast → 500"] },
];

export function TokensPage() {
  return (
    <div className="space-y-6">
      <header className="border-b border-border pb-6">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">System foundations</p>
        <h1 className="mt-2 text-3xl font-semibold">Design tokens</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">Semantic CSS custom properties are the source of truth for shared visual decisions. Components should consume token roles instead of introducing one-off values.</p>
      </header>
      <div className="space-y-3">
        {groups.map((group) => (
          <section key={group.title} className="overflow-hidden rounded-xl border border-border bg-surface">
            <h2 className="border-b border-border bg-surface-muted px-4 py-3 text-xs font-semibold">{group.title}</h2>
            <div className="grid gap-x-6 gap-y-2 px-4 py-4 sm:grid-cols-2">
              {group.tokens.map((token) => <code key={token} className="break-words text-[11px] leading-5 text-foreground-secondary">{token}</code>)}
            </div>
          </section>
        ))}
      </div>
      <p className="text-xs leading-5 text-foreground-tertiary">Theme-specific semantic values are defined in src/index.css. Product brand overrides belong in [data-brand] scopes; appearance overrides belong in [data-theme] scopes. Keep focus visibility and reduced-motion behaviour independent of brand customisation.</p>
    </div>
  );
}
