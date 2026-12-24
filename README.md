# Vikram Design System

A private, copy-paste-first UI kit for our own React projects, with the option to sell it later as a standalone UI kit.

## What lives here

- `src/components/ui/` — reusable UI components.
- `src/patterns/modules/` — complete product workflow patterns.
- `src/patterns/shared/` — shared pattern building blocks.
- `src/pages/AuthenticationTemplates.tsx` — authentication page templates.
- `src/components/MarketingPatterns.tsx` — marketing page sections.
- `tokens/tokens.json` — source design tokens.
- `src/styles/tokens.css` — generated theme CSS.
- `src/` portal — live previews and source-copy interface.

## Use in a project

Copy the selected source files, their required local dependencies, and the relevant token/theme CSS into the target project's own source tree. The target project owns the copied code.

**No npm library, package installation, package imports, or runtime connection to this repository.**

## Run this UI kit portal

```bash
npm install
npm run dev
```

After editing `tokens/tokens.json`, run `npm run tokens:build`. Use `npm run build` to typecheck and build the portal.
