# Foundation interaction test plan

Run the automated source-contract checks with `npm run test:foundation`. The production build runs the same checks before lint, type-check and Vite build.

These checks protect key implementation contracts; they do not replace browser-based interaction testing with real pointer, keyboard, assistive-technology and viewport input.

## Manual browser verification

| Area | Test | Expected result |
|---|---|---|
| Appearance | Select Light, Dark, then System | Correct palette is applied; the selected option exposes `aria-pressed="true"`. |
| Appearance | Reload after choosing Light or Dark | The chosen appearance is restored. |
| Appearance | Choose System and change the OS appearance | The interface follows the device preference without a reload. |
| Appearance | Use Tab, Shift+Tab and Enter/Space | All appearance options are reachable and operable; focus remains visible. |
| Navigation | Open the mobile navigation at a narrow viewport | Drawer opens and navigation is available. |
| Navigation | Press Escape while the mobile drawer is open | Drawer closes and focus returns to its trigger. |
| Navigation | Activate a mobile navigation link | Drawer closes and the destination is reached. |
| Navigation | Resize to desktop while the drawer is open | Mobile drawer closes; desktop navigation is shown. |
| Sidebar | Collapse and expand at desktop width | Sidebar changes width; icon-only items retain accessible names. |
| Page layout | Check narrow, medium and wide viewports | Header actions and aside content reflow without horizontal overflow. |
| Keyboard | Start at the top of each page and press Tab | Skip link appears and moves focus to the main content. |
| Reduced motion | Enable the operating-system reduced-motion preference | Non-essential transitions and animations are reduced. |

## Suggested viewport coverage

- Small mobile: 320–375 px
- Large mobile: 390–430 px
- Tablet: 768–1024 px
- Desktop: 1280–1440 px
- Wide desktop: 1920 px

Record browser, viewport, input method and outcome when reporting a failure. Verify the actual rendered experience in supported browsers; source-contract tests cannot establish visual correctness, screen-reader announcements or focus behavior.

## Automated browser and accessibility coverage

The CI workflow runs Chromium-based Playwright checks before the production build. It installs pinned browser-test tooling in the runner without adding it to the consuming application's runtime dependency graph.

Coverage includes:
- Skip-link visibility and main-content focus.
- Command-palette initial focus and focus restoration after Escape.
- Light/dark appearance and product-brand switching.
- Mobile navigation dismissal and trigger focus restoration.
- Select popup visibility without document scroll movement.
- Dashboard and service-portal rendering at a narrow mobile viewport.
- axe-core WCAG 2.1 A/AA scans on the overview, branding and dashboard template routes. CI blocks serious and critical findings.

To run locally after `npm ci`:

```bash
npm install --no-save --package-lock=false @playwright/test@1.57.0 @axe-core/playwright@4.10.2
npx playwright install chromium
npm run test:browser
```

Browser automation is a repeatable regression layer, not proof of complete WCAG conformance. Manual keyboard, screen-reader, zoom/reflow, touch and cross-browser verification remains required and must be recorded separately.

## CI browser matrix

The CI browser job runs the interaction suite in Chromium, Firefox and WebKit. The axe-core audit runs in Chromium across:
- Light and dark appearance for Default, Ocean and Forest brands.
- Overview, Branding, Components, Patterns, Templates, Dashboard, Service Portal, Records, Settings and not-found routes.

The browser suite also covers:
- Command Palette focus and focus restoration.
- Appearance and brand changes.
- Mobile navigation Escape handling and trigger focus restoration.
- Select and menu keyboard interactions without document scrolling.
- Narrow viewport overflow on Dashboard, Service Portal, Records and Settings templates.
- A real not-found route instead of redirecting unknown paths to the overview.

The browser job uploads its Playwright HTML report, screenshots, videos and traces as a seven-day CI artifact. It is isolated from the production build job so ephemeral test tooling cannot alter the locked dependency tree used by `npm ci` and `npm run build`.
