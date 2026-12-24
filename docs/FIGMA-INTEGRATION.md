# Figma integration

> **Deferred:** Figma work is explicitly out of scope for the current release. Retain this specification for later; do not block production readiness on Figma variables, publication or Code Connect.

## Source of truth
The repository owns production tokens, public React APIs and implementation. Figma owns the editable design library. Changes to either side must be reviewed together; do not silently overwrite production values.

## Foundation handoff
- Export the existing token source into Figma variables and text styles; preserve token names, values, units and semantic aliases.
- Separate primitive and semantic tokens. Document mode mappings and any values Figma cannot represent directly.
- Verify typography, spacing, radius, elevation and colour against the generated production outputs.
- Record the source revision and Figma node IDs in the mapping inventory.

## Component handoff
For each public component, record the Figma component node, public package export, supported variants, sizes, states, properties and any intentional differences. Use the package root import contract documented in COMPONENT-API-CONTRACTS.md. Do not invent props or create duplicate components to cover a visual variant.

Start with the existing primitives, then forms, navigation, feedback and overlays. Validate keyboard focus, disabled, loading, error and responsive behaviour where applicable. Document interaction behaviour that cannot be represented by a static Figma variant.

## Code Connect
Publish the library and verify account entitlement before creating mappings. Use actual published component IDs and verified public prop types. Do not fabricate node IDs or claim mappings are published before validation. Keep unsupported mappings explicitly pending.

## Product adoption
Use the public package and generated tokens in a separate consumer. Verify imports, theme styles, representative component states and keyboard access. Product-specific workflows remain in the product; shared patterns and templates must retain distinct purposes.

## Release gate
- Token generation and drift checks pass.
- Typecheck, library build and consumer checks pass.
- Figma variable and component mappings reviewed against the same source revision.
- Representative visual and accessibility checks pass.
- Run the full regression suite once at milestone completion; use targeted checks during development.

## Current status
Deferred by decision. The Figma file exists, but library contents, publication and Code Connect mappings are not verified. Resume only when explicitly requested. The current release gate covers code, tokens, consumer integration and accessibility; Figma-specific checks are deferred.
