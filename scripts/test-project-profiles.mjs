import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const [profilesSource, navigation] = await Promise.all([
  read("../src/config/projectProfiles.ts"),
  read("../src/config/navigation.ts"),
]);

const ids = (source, expression) => [...source.matchAll(expression)].map((match) => match[1]);

test("project profiles use only canonical template IDs", () => {
  const profileIds = ids(profilesSource, /^\s*id: "([^"]+)"/gm);
  const knownTemplates = new Set(ids(navigation.slice(navigation.indexOf("export const templateGroups")), /\bid:\s*"([^"]+)"/g));
  const starts = ids(profilesSource, /startTemplate: "([^"]+)"/g);
  const routeTemplates = ids(profilesSource, /template: "([^"]+)"/g);
  assert.equal(new Set(profileIds).size, profileIds.length, "Project profile IDs must be unique");
  for (const template of [...starts, ...routeTemplates]) assert.ok(knownTemplates.has(template), "Unknown template: " + template);
  assert.equal(profileIds.length, 5, "Expected the five supported project-family recipes");
});

test("every profile defines route intent, system states and consumer-owned integrations", () => {
  for (const id of ["saas-admin", "ecommerce-marketplace", "public-service-portal", "marketing-site", "internal-operations"]) {
    assert.match(profilesSource, new RegExp('id: "' + id + '"'));
  }
  assert.equal((profilesSource.match(/requiredStates:/g) ?? []).length, 5);
  assert.equal((profilesSource.match(/integrationsOwnedByConsumer:/g) ?? []).length, 5);
  assert.match(profilesSource, /forbidden/);
  assert.match(profilesSource, /not-found/);
});
