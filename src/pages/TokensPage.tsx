import tokens from "../../tokens/tokens.json";

const formatValue = (value: string) => value.startsWith("$") ? `primitive ${value.slice(1)}` : value;
const entries = (group: Record<string, string>, prefix: string) =>
  Object.entries(group).map(([name, value]) => [`${prefix}${name}`, formatValue(value)] as const);

const groups = [
  { title: "Primitive colour palette", tokens: entries(tokens.primitives.color, "--vds-primitive-color-") },
  {
    title: "Semantic colour roles",
    tokens: Object.entries(tokens.themes.light.color).map(([name, light]) => [
      `--vds-color-${name}`,
      `Light: ${formatValue(light)} · Dark: ${formatValue(tokens.themes.dark.color[name as keyof typeof tokens.themes.dark.color])}`,
    ] as const),
  },
  ...Object.entries(tokens.typography).map(([group, values]) => ({
    title: `Typography · ${group.replaceAll("-", " ")}`,
    tokens: entries(values, `--vds-typography-${group}-`),
  })),
  { title: "Spacing", tokens: entries(tokens.spacing, "--vds-spacing-") },
  { title: "Sizing", tokens: entries(tokens.sizing, "--vds-sizing-") },
  { title: "Radius", tokens: entries(tokens.radius, "--vds-radius-") },
  { title: "Border width", tokens: entries(tokens["border-width"], "--vds-border-width-") },
  { title: "Opacity", tokens: entries(tokens.opacity, "--vds-opacity-") },
  { title: "Interaction", tokens: entries(tokens.interaction, "--vds-interaction-") },
  { title: "Motion", tokens: entries(tokens.motion, "--vds-motion-") },
  { title: "Elevation", tokens: entries(tokens.elevation, "--vds-elevation-") },
  { title: "Layering", tokens: entries(tokens["z-index"], "--vds-z-index-") },
  { title: "Responsive breakpoints", tokens: entries(tokens.breakpoints, "--vds-breakpoint-") },
  {
    title: "Product brand overrides",
    tokens: Object.entries(tokens.brands).flatMap(([brand, config]) =>
      Object.entries(config.color).map(([name, value]) => [`${brand} · --vds-color-${name}`, value] as const),
    ),
  },
];

export function TokensPage() {
  return (
    <div className="space-y-6">
      <header className="border-b border-border pb-6">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">System foundations</p>
        <h1 className="mt-2 text-3xl font-semibold">Design tokens</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">
          The canonical source is tokens/tokens.json. Generated CSS is consumed by the portal and checked during every production build.
          Components should use semantic roles; primitives are reserved for theme definitions.
        </p>
      </header>
      <div className="space-y-3">
        {groups.map((group) => (
          <section key={group.title} className="overflow-hidden rounded-xl border border-border bg-surface">
            <h2 className="border-b border-border bg-surface-muted px-4 py-3 text-xs font-semibold">{group.title}</h2>
            <div className="grid gap-x-6 gap-y-2 px-4 py-4 sm:grid-cols-2">
              {group.tokens.map(([name, value]) => (
                <div key={name} className="min-w-0">
                  <code className="block break-words text-[11px] font-medium text-foreground">{name}</code>
                  <span className="mt-0.5 block break-words text-[10px] leading-4 text-foreground-tertiary">{value}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="rounded-lg border border-border bg-surface-muted p-4">
        <h2 className="text-xs font-semibold">Token workflow</h2>
        <p className="mt-1 text-xs leading-5 text-foreground-secondary">
          Edit the JSON source, run <code>npm run tokens:build</code>, then run <code>npm run tokens:check</code>.
          The production build fails when generated CSS is out of sync. Legacy --ds-*, --space-*, --radius-* and typography aliases remain mapped for a controlled migration.
        </p>
      </div>
    </div>
  );
}
