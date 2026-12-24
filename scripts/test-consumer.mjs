import { mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const consumer = resolve(root, "examples/consumer");
const artifacts = resolve(root, ".artifacts");

function run(args, cwd, label) {
  const result = spawnSync("npm", args, { cwd, encoding: "utf8", stdio: "inherit" });
  if (result.status !== 0) {
    throw new Error(`${label} failed with exit code ${result.status ?? "unknown"}`);
  }
}

mkdirSync(artifacts, { recursive: true });

const packed = spawnSync(
  "npm",
  ["pack", "./packages/react", "--pack-destination", artifacts, "--json"],
  { cwd: root, encoding: "utf8" },
);
if (packed.status !== 0) {
  process.stderr.write(packed.stderr);
  throw new Error("Creating the distributable package archive failed.");
}

const [packInfo] = JSON.parse(packed.stdout);
if (!packInfo?.filename || !Array.isArray(packInfo.files)) {
  throw new Error("npm pack did not return the expected archive manifest.");
}

const packedPaths = packInfo.files.map((file) => file.path);
const packageManifest = JSON.parse(readFileSync(resolve(root, "packages/react/package.json"), "utf8"));
if (packageManifest.exports?.["./patterns"]?.import !== "./dist/patterns.js") {
  throw new Error("The public patterns export does not point to the built patterns entry.");
}
if (packageManifest.exports?.["./templates"]?.import !== "./dist/templates.js") {
  throw new Error("The public templates export does not point to the built templates entry.");
}
const requiredPaths = [
  "package.json",
  "README.md",
  "dist/index.js",
  "dist/patterns.js",\n  "dist/templates.js",
  "dist/style.css",
  "dist/types/packages/react/src/index.d.ts",
  "dist/types/packages/react/src/patterns.d.ts",\n  "dist/types/packages/react/src/templates.d.ts",
];
const missingPaths = requiredPaths.filter((path) => !packedPaths.includes(path));
if (missingPaths.length) {
  throw new Error(`Package archive is missing required files: ${missingPaths.join(", ")}`);
}

const forbiddenPrefixes = ["src/", "examples/", "docs/", "tests/", "scripts/"];
const leakedPaths = packedPaths.filter((path) =>
  forbiddenPrefixes.some((prefix) => path.startsWith(prefix)),
);
if (leakedPaths.length) {
  throw new Error(`Portal or source-only files leaked into the package: ${leakedPaths.join(", ")}`);
}

const archive = resolve(artifacts, packInfo.filename);
console.log(`Installing package archive: ${packInfo.filename}`);
console.log(`Verified archive contents (${packedPaths.length} files): ${requiredPaths.join(", ")}`);

run(["install", "--workspaces=false", "--package-lock=false", "--no-audit", "--no-fund"], consumer, "Consumer dependency install");
run(["install", "--workspaces=false", "--package-lock=false", "--no-save", "--no-audit", "--no-fund", archive], consumer, "Package archive install");
run(["run", "build"], consumer, "Independent consumer production build");

console.log("Consumer verification passed using the packed library artifact.");
