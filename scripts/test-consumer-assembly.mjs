import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const execFileAsync = promisify(execFile);
const root = fileURLToPath(new URL("..", import.meta.url));
const copy = async (source, destination) => {
  const target = path.join(fixture, destination);
  await mkdir(path.dirname(target), { recursive: true });
  await copyFile(path.join(root, source), target);
};
const resolveLocalImport = async (fromFile, specifier) => {
  const base = path.resolve(path.dirname(fromFile), specifier);
  const candidates = [
    base,
    ...[".tsx", ".ts", ".jsx", ".js", ".mjs", ".css", ".json"].map((extension) => base + extension),
    ...["index.tsx", "index.ts", "index.jsx", "index.js"].map((file) => path.join(base, file)),
  ];
  for (const candidate of candidates) {
    try { if ((await (await import("node:fs/promises")).stat(candidate)).isFile()) return candidate; }
    catch { /* try the next supported resolution */ }
  }
  return null;
};
const copyDependencyGraph = async (entryFiles) => {
  const pending = entryFiles.map((file) => path.join(root, file));
  const copied = new Set();
  while (pending.length) {
    const source = pending.pop();
    if (copied.has(source)) continue;
    copied.add(source);
    const relative = path.relative(root, source);
    assert.ok(!relative.startsWith(".."), "Dependency escaped the design-system source tree");
    await copy(relative, relative);
    const content = await readFile(source, "utf8");
    const imports = [...content.matchAll(/(?:import|export)\\s+(?:[\\s\\S]*?\\s+from\\s*)?["']([^"']+)["']/g)];
    for (const match of imports) {
      if (!match[1].startsWith(".")) continue;
      const dependency = await resolveLocalImport(source, match[1]);
      assert.ok(dependency, "Unresolved canonical dependency " + match[1] + " in " + relative);
      if (!copied.has(dependency)) pending.push(dependency);
    }
  }
};
let fixture;

test("copied foundation assembles and builds as an independent multi-page consumer app", async () => {
  fixture = await mkdtemp(path.join(root, ".consumer-assembly-"));
  try {
    for (const [source, destination] of [
      ["src/components/ui/layout/ApplicationShell.tsx", "src/components/ui/layout/ApplicationShell.tsx"],
      ["src/components/ui/layout/PageLayout.tsx", "src/components/ui/layout/PageLayout.tsx"],
      ["src/providers/ThemeProvider.tsx", "src/providers/ThemeProvider.tsx"],
      ["src/styles/tokens.css", "src/styles/tokens.css"],
      ["src/index.css", "src/index.css"],
      ["tokens/tokens.json", "tokens/tokens.json"],
    ]) await copy(source, destination);

    // Copy the complete relative dependency closure for one canonical workflow
    // pattern and one authentication template, including the shared UI library.
    await copyDependencyGraph([
      "src/patterns/modules/list-detail-pattern.tsx",
      "src/pages/AuthenticationTemplates.tsx",
      "src/components/VerificationCode.tsx",
    ]);

    await writeFile(path.join(fixture, "package.json"), JSON.stringify({
      name: "consumer-assembly-fixture",
      private: true,
      type: "module",
      dependencies: {
        "lucide-react": "^1.96.0",
        clsx: "^2.1.1",
        "tailwind-merge": "^3.3.1",
        react: "^19.1.0",
        "react-dom": "^19.1.0",
        "react-router-dom": "^7.6.2",
      },
      devDependencies: {
        "@vitejs/plugin-react": "^5.0.0",
        "@tailwindcss/vite": "^4.1.0",
        tailwindcss: "^4.1.0",
        typescript: "~5.8.3",
        vite: "^7.0.0",
      },
      scripts: {
        typecheck: "tsc --noEmit --project tsconfig.json",
        build: "vite build",
      },
    }, null, 2));

    await writeFile(path.join(fixture, "vite.config.ts"), "import { defineConfig } from \"vite\";\nimport react from \"@vitejs/plugin-react\";\nimport tailwindcss from \"@tailwindcss/vite\";\n\nexport default defineConfig({ plugins: [react(), tailwindcss()] });\n");

    // Generate a fixture-owned lockfile, then install only from that lockfile.
    await execFileAsync("npm", ["install", "--package-lock-only", "--no-audit", "--no-fund"], { cwd: fixture, timeout: 180000 });
    assert.ok((await readFile(path.join(fixture, "package-lock.json"), "utf8")).includes("\"lockfileVersion\""));
    await execFileAsync("npm", ["ci", "--no-audit", "--no-fund"], { cwd: fixture, timeout: 300000 });

    await writeFile(path.join(fixture, "index.html"), `<!doctype html>
<html lang="en">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Consumer app</title></head>
  <body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body>
</html>`);

    await writeFile(path.join(fixture, "tsconfig.json"), JSON.stringify({
      compilerOptions: {
        target: "ES2022",
        useDefineForClassFields: true,
        lib: ["ES2022", "DOM", "DOM.Iterable"],
        module: "ESNext",
        skipLibCheck: true,
        moduleResolution: "bundler",
        verbatimModuleSyntax: true,
        noEmit: true,
        jsx: "react-jsx",
        strict: true,
        noUnusedLocals: true,
        noUnusedParameters: true,
        noFallthroughCasesInSwitch: true,
        resolveJsonModule: true,
        types: ["vite/client"],
      },
      include: ["src"],
    }, null, 2));

    await writeFile(path.join(fixture, "src/main.tsx"), `import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode><App /></React.StrictMode>,
);
`);

    await writeFile(path.join(fixture, "src/App.tsx"), `import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { LayoutDashboard, ListFilter, Settings, Users } from "lucide-react";
import { ListDetailPattern } from "./patterns/modules/list-detail-pattern";
import { LoginTemplate } from "./pages/AuthenticationTemplates";
import { ApplicationShell } from "./components/ui/layout/ApplicationShell";
import { PageLayout, ResponsiveGrid } from "./components/ui/layout/PageLayout";
import { ThemeProvider } from "./providers/ThemeProvider";

const navigation = [
  { id: "dashboard", label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard size={18} /> },
  { id: "customers", label: "Customers", href: "/customers", icon: <Users size={18} /> },
  { id: "settings", label: "Settings", href: "/settings", icon: <Settings size={18} /> },
  { id: "list-detail", label: "List detail", href: "/patterns/list-detail", icon: <ListFilter size={18} /> },
  { id: "sign-in", label: "Sign in", href: "/sign-in", icon: <Users size={18} /> },
];

function DashboardPage() {
  return <PageLayout title="Dashboard" description="A consumer-owned workspace." width="wide">
    <ResponsiveGrid>
      {["Revenue", "Orders", "Customers"].map((label) => <section key={label} className="rounded-xl border border-border bg-surface p-5">
        <h2 className="text-sm text-foreground-secondary">{label}</h2>
        <p className="mt-2 text-2xl font-semibold">Sample data</p>
      </section>)}
    </ResponsiveGrid>
  </PageLayout>;
}

function CustomersPage() {
  return <PageLayout title="Customers" description="A consumer-owned list workflow." actions={<a className="rounded-lg bg-primary px-3 py-2 text-sm font-medium text-on-primary" href="/customers/new">Add customer</a>}>
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <table className="w-full text-left text-sm"><thead className="bg-surface-muted text-foreground-secondary"><tr><th className="p-3 font-medium">Name</th><th className="p-3 font-medium">Email</th><th className="p-3 font-medium">Status</th></tr></thead>
        <tbody><tr className="border-t border-border"><td className="p-3 font-medium">Aditi Sharma</td><td className="p-3">aditi@example.com</td><td className="p-3">Active</td></tr><tr className="border-t border-border"><td className="p-3 font-medium">Rohan Mehta</td><td className="p-3">rohan@example.com</td><td className="p-3">Pending</td></tr></tbody>
      </table>
    </div>
  </PageLayout>;
}

function CustomerCreatePage() {
  const [saved, setSaved] = useState(false);
  return <PageLayout title="Add customer" description="A consumer-owned create form." width="reading">
    <form className="space-y-4 rounded-xl border border-border bg-surface p-5" onSubmit={(event) => { event.preventDefault(); setSaved(true); }}>
      <label className="block text-sm font-medium">Full name<input required name="name" autoComplete="name" className="mt-1 block w-full rounded-lg border border-border bg-background px-3 py-2" /></label>
      <label className="block text-sm font-medium">Email<input required type="email" name="email" autoComplete="email" className="mt-1 block w-full rounded-lg border border-border bg-background px-3 py-2" /></label>
      <label className="block text-sm font-medium">Status<select name="status" className="mt-1 block w-full rounded-lg border border-border bg-background px-3 py-2"><option>Active</option><option>Pending</option></select></label>
      <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-on-primary">Save customer</button>
      {saved && <p role="status" className="text-sm text-success">Demo record submitted. No backend persistence is connected.</p>}
    </form>
  </PageLayout>;
}

function SignInPage() {
  const [submitted, setSubmitted] = useState(false);
  return <PageLayout title="Sign in" description="A consumer-owned authentication entry point." width="reading">
    <form className="space-y-4 rounded-xl border border-border bg-surface p-5" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
      <label className="block text-sm font-medium">Work email<input required type="email" autoComplete="username" className="mt-1 block w-full rounded-lg border border-border bg-background px-3 py-2" /></label>
      <label className="block text-sm font-medium">Password<input required type="password" autoComplete="current-password" className="mt-1 block w-full rounded-lg border border-border bg-background px-3 py-2" /></label>
      <button type="submit" className="w-full rounded-lg bg-primary px-4 py-2 text-sm font-medium text-on-primary">Continue</button>
      {submitted && <p role="status" className="text-sm text-foreground-secondary">Preview only. Connect an authentication provider for real sign-in.</p>}
    </form>
  </PageLayout>;
}

function SettingsPage() {
  return <PageLayout title="Settings" description="Application settings belong to the consuming product."><p className="text-sm text-foreground-secondary">Settings state remains consumer-owned.</p></PageLayout>;
}

function Workspace() {
  const location = useLocation();
  const items = navigation.map((item) => ({ ...item, current: location.pathname === item.href }));
  return <ApplicationShell brand={<span className="font-semibold">Consumer workspace</span>} navigation={[{ items }]}>
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/customers" element={<CustomersPage />} />
      <Route path="/customers/new" element={<CustomerCreatePage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/sign-in" element={<SignInPage />} />
    </Routes>
  </ApplicationShell>;
}

export default function App() {
  return <ThemeProvider><BrowserRouter><Workspace /></BrowserRouter></ThemeProvider>;
}
`);

    const copiedSource = await Promise.all([
      "src/App.tsx",
      "src/main.tsx",
      "src/components/ui/layout/ApplicationShell.tsx",
      "src/components/ui/layout/PageLayout.tsx",
      "src/providers/ThemeProvider.tsx",
    ].map((file) => readFile(path.join(fixture, file), "utf8")));
    assert.doesNotMatch(copiedSource.join("\n"), /vikram-design-system/, "consumer source must not reference the source repository");
    for (const [index, file] of ["src/App.tsx", "src/main.tsx", "src/components/ui/layout/ApplicationShell.tsx", "src/components/ui/layout/PageLayout.tsx", "src/providers/ThemeProvider.tsx", "src/patterns/modules/list-detail-pattern.tsx", "src/pages/AuthenticationTemplates.tsx", "src/components/VerificationCode.tsx"].entries()) {
      for (const match of copiedSource[index].matchAll(/from\s+["'](\.[^"']+)["']/g)) {
        const resolved = path.resolve(fixture, path.dirname(file), match[1]);
        assert.ok(resolved.startsWith(fixture + path.sep), "relative import must stay inside consumer fixture: " + match[1]);
      }
    }

    const packageManifest = JSON.parse(await readFile(path.join(fixture, "package.json"), "utf8"));
    for (const dependency of ["react", "react-dom", "react-router-dom", "lucide-react", "clsx", "tailwind-merge", "vite", "@vitejs/plugin-react", "@tailwindcss/vite", "tailwindcss", "typescript"]) {
      assert.ok(packageManifest.dependencies[dependency] ?? packageManifest.devDependencies?.[dependency], "consumer dependency must be declared: " + dependency);
    }

    await execFileAsync("npm", ["run", "typecheck"], { cwd: fixture, timeout: 120000 });
    await execFileAsync("npm", ["run", "build"], { cwd: fixture, timeout: 180000 });

    const outputFiles = await readdir(path.join(fixture, "dist", "assets"));
    assert.ok(outputFiles.some((file) => file.endsWith(".js")), "consumer JavaScript bundle must be emitted");
    assert.ok(outputFiles.some((file) => file.endsWith(".css")), "consumer CSS bundle must be emitted");
    assert.ok((await readFile(path.join(fixture, "dist", "index.html"), "utf8")).includes("/assets/"), "consumer HTML must reference built assets");
  } finally {
    if (fixture) await rm(fixture, { recursive: true, force: true });
  }
});
