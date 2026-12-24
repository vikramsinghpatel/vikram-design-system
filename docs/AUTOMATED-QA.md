# Automated quality checks

The repository runs a lightweight Playwright suite against the Vite app in CI.

## Coverage
- Portal entry point and primary section navigation
- Dedicated routes for every registered pattern
- Reachable preview routes for every registered page template
- Light, dark and system appearance controls
- Native dialog open and Escape-to-close behavior
- Horizontal overflow at 360, 390, 768, 1280 and 1440 CSS pixels
- axe-core WCAG 2.0/2.1 A and AA scan of the initial portal view

## Run locally
```bash
npm install
npx playwright install chromium
npm run test:e2e
```

The accessibility smoke test fails on critical axe findings and prints serious findings for follow-up. Pattern route coverage also checks that each registered pattern resolves to a single preview article. It is a regression signal, not a WCAG conformance certification. Axe does not validate every interaction state, keyboard workflow, screen-reader announcement, visual focus treatment, content quality or human usability. Continue the manual checks in [ACCESSIBILITY.md](./ACCESSIBILITY.md).
