import { Card } from "../components/ui";

const steps = [
  ["Choose", "Open a component, pattern or template and review its live behaviour."],
  ["Copy", "Copy the implementation and every dependency listed for that asset."],
  ["Adapt", "Place the files in your product and connect your own data, routes and business logic."],
  ["Verify", "Run the product build, keyboard checks and accessibility review."],
];

export function DevelopersPage() {
  return (
    <div className="space-y-6">
      <header className="border-b border-border pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-foreground-tertiary">Adoption</p>
        <h1 className="mt-2 text-3xl font-semibold">Copy into your project</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">
          Take the source code you need, add it to your own React project, and adapt it there.
          No design-system package installation or runtime import is required.
        </p>
      </header>

      <Card padding="md">
        <h2 className="text-sm font-semibold">The workflow</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {steps.map(([title, description], index) => (
            <li key={title} className="flex gap-3 rounded-md bg-surface-muted p-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface text-xs font-semibold">{index + 1}</span>
              <div>
                <p className="text-xs font-semibold">{title}</p>
                <p className="mt-1 text-xs leading-5 text-foreground-secondary">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>

      <Card padding="md">
        <h2 className="text-sm font-semibold">Project requirements</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-5 text-foreground-secondary">
          <li>React 19 with TypeScript.</li>
          <li>Tailwind CSS v4 with its Vite integration.</li>
          <li>Install the external packages shown in each source bundle, such as Lucide React or the class-name utilities when they are used.</li>
          <li>Import Tailwind and the copied token stylesheet from your application global CSS; keep the token file alongside your copied source.</li>
        </ul>
      </Card>

      <Card padding="md">
        <h2 className="text-sm font-semibold">Source locations</h2>
        <dl className="mt-3 space-y-3 text-xs">
          {[
            ["Components", "src/components/ui/"],
            ["Patterns", "src/patterns/modules/"],
            ["Shared pattern building blocks", "src/patterns/shared/"],
            ["Authentication templates", "src/pages/AuthenticationTemplates.tsx"],
            ["Marketing sections", "src/components/MarketingPatterns.tsx"],
            ["Tokens", "tokens/tokens.json + src/styles/tokens.css"],
          ].map(([label, path]) => (
            <div key={label} className="flex flex-wrap justify-between gap-2 border-b border-border pb-2 last:border-0">
              <dt className="text-foreground-secondary">{label}</dt>
              <dd className="font-mono text-foreground">{path}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card padding="md">
        <h2 className="text-sm font-semibold">Copy contract</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-5 text-foreground-secondary">
          <li>Copy the selected source and all required internal dependencies.</li>
          <li>Copy the semantic token CSS used by the implementation.</li>
          <li>Keep API calls, persistence, routing and business rules inside your product.</li>
          <li>For Next.js App Router, place interactive components below a Client Component boundary.</li>
          <li>After copying, the destination project owns and maintains its code independently.</li>
        </ul>
      </Card>

      <p className="text-xs leading-5 text-foreground-tertiary">
        Each source panel resolves local TypeScript imports, lists external package dependencies and includes the generated token CSS. Review the included-file list before copying; the destination project owns the copied code.
      </p>
    </div>
  );
}
