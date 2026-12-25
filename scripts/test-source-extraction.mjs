import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { collectImportDeclarations, stripDesignSystemUiImports } from "../src/lib/sourceExtraction.mjs";

test("collects complete single-line and multiline import declarations", () => {
  const input = [
    'import React from "react";',
    'import {',
    '  Button,',
    '  Card,',
    '} from "../components/ui";',
    'import type { User } from "../types";',
    'import "../styles.css";',
    "export function Example() {}",
  ].join("\n");
  const imports = collectImportDeclarations(input);
  assert.equal(imports.length, 4);
  assert.match(imports[1], /Button,[\s\S]*Card,[\s\S]*from "\.\.\/components\/ui"/);
  assert.match(imports[2], /import type \{ User \} from "\.\.\/types"/);
  assert.equal(imports[3], 'import "../styles.css";');
});

test("removes multiline design-system UI imports without damaging other imports", () => {
  const input = [
    'import React from "react";',
    'import {',
    '  Button,',
    '  Card,',
    '} from "../components/ui";',
    'import type { User } from "../types";',
    'import { formatDate } from "../utils/date";',
    "export function Example() {}",
  ].join("\n");
  const output = stripDesignSystemUiImports(input);
  assert.doesNotMatch(output, /from "\.\.\/components\/ui"/);
  assert.match(output, /import React from "react"/);
  assert.match(output, /import type \{ User \} from "\.\.\/types"/);
  assert.match(output, /import \{ formatDate \} from "\.\.\/utils\/date"/);
  assert.match(output, /export function Example/);
});

test("preserves package imports and non-UI local imports", () => {
  const input = [
    'import { useMemo } from "react";',
    'import { schema } from "../validation/schema";',
    'import { Button } from "../components/ui/button";',
    "const value = useMemo(() => schema, []);",
  ].join("\n");
  const output = stripDesignSystemUiImports(input);
  assert.match(output, /from "react"/);
  assert.match(output, /from "\.\.\/validation\/schema"/);
  assert.doesNotMatch(output, /components\/ui\/button/);
});
