import { mkdirSync } from "node:fs";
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
  return result;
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
if (!packInfo?.filename) {
  throw new Error("npm pack did not return an archive filename.");
}

const archive = resolve(artifacts, packInfo.filename);
console.log(`Installing package archive: ${packInfo.filename}`);

run(["install", "--workspaces=false", "--no-audit", "--no-fund"], consumer, "Consumer dependency install");
run(["install", "--workspaces=false", "--no-save", "--no-audit", "--no-fund", archive], consumer, "Package archive install");
run(["run", "build"], consumer, "Independent consumer production build");

console.log("Consumer verification passed using the packed library artifact.");
