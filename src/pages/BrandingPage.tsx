import { Card } from "../components/ui";
import { useTheme } from "../providers/ThemeProvider";

export function BrandingPage() {
  const { brand } = useTheme();

  return (
    <div className="space-y-6">
      <header className="border-b border-border pb-6">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">Identity</p>
        <h1 className="mt-2 text-3xl font-semibold">Branding</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">
          Brand identity and light/dark appearance are independent. Product colours are applied through semantic tokens, so shared components do not need product-specific variants.
        </p>
      </header>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card padding="md">
          <p className="text-xs text-foreground-secondary">Current preview</p>
          <h2 className="mt-2 text-xl font-semibold capitalize">{brand} brand</h2>
          <div className="mt-6 flex gap-3">
            <span className="size-12 rounded-lg bg-primary" />
            <span className="size-12 rounded-lg bg-secondary" />
            <span className="size-12 rounded-lg border border-border bg-surface-muted" />
          </div>
          <p className="mt-4 text-xs text-foreground-secondary">Primary, secondary and surface roles are applied through semantic CSS variables.</p>
        </Card>
        <Card padding="md">
          <h2 className="text-sm font-semibold">Brand architecture</h2>
          <ul className="mt-4 space-y-3 text-xs leading-5 text-foreground-secondary">
            <li>• Brand identity is independent from light/dark appearance.</li>
            <li>• Brand overrides are scoped to an application boundary.</li>
            <li>• Custom products can provide semantic colour tokens without editing shared CSS.</li>
            <li>• Shared components consume semantic roles, never raw brand palette values.</li>
          </ul>
        </Card>
      </div>
      <Card padding="md">
        <h2 className="text-sm font-semibold">Add a product brand</h2>
        <p className="mt-2 text-xs leading-5 text-foreground-secondary">
          Pass a stable brand key and semantic overrides to ThemeProvider. Supply the complete set of brand-critical roles—primary, hover, on-primary and focus—and validate contrast in both appearances.
        </p>
        <pre className="mt-4 overflow-x-auto rounded-lg bg-surface-muted p-4 text-[11px] leading-5 text-foreground-secondary"><code>{`<ThemeProvider
  defaultBrand="acme"
  themeTokens={{
    "--vds-color-primary": "#1d4ed8",
    "--vds-color-primary-hover": "#1e40af",
    "--vds-color-on-primary": "#ffffff",
    "--vds-color-focus": "#2563eb",
  }}
>
  <ProductApp />
</ThemeProvider>`}</code></pre>
        <p className="mt-3 text-[11px] leading-5 text-foreground-tertiary">
          Set persist=false when the consuming application owns appearance preference storage. For flash-free startup, apply the resolved theme attributes before React mounts.
        </p>
      </Card>
    </div>
  );
}
