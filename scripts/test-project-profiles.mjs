import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const profilesSource = await readFile(new URL("../src/config/projectProfiles.ts", import.meta.url), "utf8");

test("project profiles define unique route-planning identities without page templates", () => {
  const profileIds = [...profilesSource.matchAll(/^\s*id: "([^"]+)"/gm)].map((match) => match[1]);
  assert.equal(new Set(profileIds).size, profileIds.length, "Project profile IDs must be unique");
  assert.equal(profileIds.length, 5, "Expected the five supported project-family outlines");
  assert.doesNotMatch(profilesSource, /startTemplate|\btemplate:/i);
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
