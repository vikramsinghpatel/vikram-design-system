# AI assistant instructions

## Product contract
This repository is a copy-paste-first frontend foundation and interactive source catalogue. It is not a published npm UI library. A consuming application copies the selected source, its required non-UI local dependencies, and the generated token/theme CSS into its own codebase. It does not install or import this repository at runtime.

The goal is to assemble complete, coherent product frontends from canonical implementations—not to invent a parallel design system.

## Non-negotiable stack
- React 19 + TypeScript.
- Tailwind CSS v4 for component and layout styling.
- CSS custom properties for design tokens and themes.
- tokens/tokens.json is the token source of truth; src/styles/tokens.css is generated. Never hand-edit generated token CSS.
- Inter typography and Lucide React icons.
- Do not introduce SCSS, a second styling system, or a competing token source.
- Follow the repository's Google / Material 3 visual and UX direction with a disciplined less-is-more approach.

## Source-of-truth map
Use these files in this order; do not create duplicate implementations or shadow registries.

| Concern | Canonical source |
|---|---|
| Design tokens and theme values | tokens/tokens.json |
| Generated theme CSS | src/styles/tokens.css (generated; do not edit) |
| Theme runtime and provider API | src/providers/ThemeProvider.tsx |
| UI component implementation and public exports | src/components/ui/** and category index.ts files |
| UI component catalogue/navigation | src/config/navigation.ts |
| Component descriptions and usage guidance | src/pages/components/componentDocs.ts |
| Pattern identity, purpose, group and boundary | src/patterns/catalog.ts |
| Pattern implementation | src/patterns/modules/** or src/components/MarketingPatterns.tsx |
| Pattern preview registration | src/patterns/registry.tsx |
| Application shell and page layout | src/components/ui/layout/ApplicationShell.tsx and PageLayout.tsx |
| Page template implementation | src/pages/**Template.tsx and src/pages/AuthenticationTemplates.tsx |
| Template catalogue/navigation | src/config/navigation.ts |
| Source lookup and copy-ready extraction | src/lib/sourceCatalog.ts |
| Source editor and selectable file tabs | src/components/playground/SourceCodePanel.tsx |
| Portal routes | src/app/AppRoutes.tsx |

When adding or renaming a component, pattern, or template, inspect every relevant registry above and update only the registries required for discovery, preview, and source retrieval. Keep IDs stable and consistent. Do not assume that adding a source file automatically registers it.

## Selection and composition rules
1. Inspect the existing catalogue before creating a component or pattern.
2. Reuse the closest canonical implementation. Extend it only when the new requirement is genuinely missing.
3. Keep boundaries clear: a component is a UI primitive; a pattern is a focused workflow or composable section; a template is a complete page-level experience; a shell owns application navigation and chrome.
4. Compose pages from the existing shell, page layout, components and patterns. Do not duplicate their markup or styling.
5. Prefer semantic HTML and native browser behavior. Use ARIA only when native semantics do not express the required role or state.
6. Design every state: default, hover, focus-visible, active/selected, disabled, loading, empty, error and success where applicable.
7. Support responsive reflow, keyboard use, visible focus, reduced motion, zoom and long content.
8. Keep visual hierarchy clear. Avoid duplicate navigation, repeated content, unnecessary cards, decoration and redundant helper copy.

## Copy-paste source contract
- The source panel must show the selected component/pattern/template implementation and its usage—not a recursive bundle of other design-system UI components.
- Never add imports for other UI components from this design system to a selected source example. The consuming project copies the UI library as a whole; those imports are redundant and break the selected-source contract.
- Preserve genuinely necessary external/package imports and required non-UI local dependencies. State clearly when an example expects the copied UI library or theme foundation to exist.
- Do not concatenate unrelated files. Each file belongs in its own selectable source tab.
- Keep examples formatted, lintable and readable in the VS Code-style source viewer.
- When editing source extraction, verify both single-file and multi-file cases, including multiline imports. Do not silently return a misleading partial source file.

## Product and integration boundaries
- Previews and patterns may use local sample data. Do not describe them as backend-connected or production-integrated unless the repository actually implements that integration.
- Authentication providers, API contracts, persistence, business rules, authorization, secrets and deployment belong to the consuming application unless explicitly implemented here.
- Do not invent API endpoints, data models, credentials or product-specific rules.
- Keep sample data clearly identifiable and easy to replace.

## Change workflow
1. Inspect the canonical implementation and its consumers before editing.
2. State the intended architecture briefly when a change crosses multiple layers.
3. Make the smallest coherent change; avoid unrelated refactors.
4. Update exports, catalogue metadata, preview registration, source lookup, docs and tests together when applicable.
5. Run the relevant checks. The required final validation is:

   npm run build

   This runs token validation, foundation source-contract tests, ESLint, TypeScript and the Vite production build.
6. Do not claim a build, browser test, screen-reader test or WCAG conformance that was not actually run.
7. Keep manual browser and assistive-technology verification distinct from automated source-contract checks.

## Useful commands
- npm run dev
- npm run tokens:build
- npm run tokens:check
- npm run test:foundation
- npm run lint
- npm run typecheck
- npm run build

For the fuller consumer assembly workflow, read docs/ai/assembly-guide.md. For current foundation gaps and verification criteria, read docs/architecture/frontend-foundation-audit.md.
