# Material 3 foundations

Material Design 3 is the foundation for this system's color roles, typography, shape, elevation, motion, and interaction states. The canonical token source is `tokens/tokens.json`; never edit generated `src/styles/tokens.css` by hand.

## Token workflow

1. Edit `tokens/tokens.json`.
2. Run `npm run tokens:build`.
3. Run `npm run build` to verify generated CSS, lint, types, and the production bundle.

## Theme and brand

`ThemeProvider` scopes appearance and brand attributes to its subtree:

```tsx
import { ThemeProvider, useTheme } from "./providers/ThemeProvider";

function ThemeControls() {
  const { appearance, setAppearance, brand, setBrand } = useTheme();

  return (
    <>
      <button onClick={() => setAppearance("light")}>Light</button>
      <button onClick={() => setAppearance("dark")}>Dark</button>
      <button onClick={() => setAppearance("system")}>System</button>
      <button onClick={() => setBrand("ocean")}>Ocean</button>
      <button onClick={() => setBrand("forest")}>Forest</button>
    </>
  );
}

<ThemeProvider defaultAppearance="system" defaultBrand="default">
  <App />
</ThemeProvider>
```

Appearance supports `light`, `dark`, and `system`. Brand values map to generated `data-brand` selectors. Built-in brands are `default`, `ocean`, and `forest`; add new brand overrides in the token source. Keep overrides semantic and avoid hard-coded brand colors in components. Each built-in brand supplies paired light/dark Material 3 primary, secondary and tertiary role overrides under `brands.<name>.m3`. The generator emits scoped M3 role overrides for the selected brand and appearance; legacy secondary semantic aliases are mapped to the selected brand’s secondary-container roles. Define both appearances and keep every foreground/container pair contrast-safe.

Place the provider above every surface that should respond to theme changes. The document root remains transparent so the provider's themed surface paints the full application, including dark mode.

## Color roles

Use `--vds-m3-color-*` for Material 3 roles such as `primary`, `on-primary`, `primary-container`, `surface-container-low`, and `outline-variant`. These are separate from legacy compatibility roles under `--vds-color-*`. New components should prefer M3 roles; migrate existing components deliberately rather than changing their appearance implicitly.

## Typography and shape

Typography roles are exposed as `--vds-m3-type-{role}-size`, `-line-height`, `-weight`, and `-tracking`. The 15 roles follow the M3 type scale. Shape roles are exposed as `--vds-m3-shape-*`.

## Elevation

Shadow levels are exposed as `--vds-m3-elevation-shadow-level0` through `level5` and Tailwind aliases `--shadow-m3-level0` through `level5`. Tonal surface overlays are exposed as `--m3-surface-tint-level0` through `level5`; apply them to elevated surfaces using the active theme's surface tint. Prefer semantic surface-container roles when they express hierarchy more clearly than a shadow.

## Motion and state layers

Motion duration and easing tokens use `--vds-m3-motion-*`. State-layer opacities use `--vds-m3-state-layer-hover`, `focus`, `pressed`, and `dragged`. Respect `prefers-reduced-motion`; never rely on motion alone to communicate state.

## Accessibility

- Use semantic HTML and preserve keyboard interaction.
- Keep visible focus indicators; do not remove `:focus-visible` outlines.
- Validate text and component contrast for every theme and brand combination.
- Pair meaningful icons with accessible names.
- Provide reduced-motion alternatives for non-essential transitions.

## Component coverage

The component library uses Material 3 roles and interaction patterns where they fit reusable web UI:

- Actions: Button, Icon button, Floating action button, Chip and Menu.
- Inputs and selection: Input, Textarea, exposed-dropdown Select, Combobox, Multi-select, Checkbox, Radio group, Switch, Slider, Date picker and Time picker.
- Containers and navigation: Card, Accordion, Tabs, Breadcrumbs, Dialog and Drawer.
- Feedback and status: Alert, Snackbar, Badge, Tooltip, Progress and Skeleton.
- Data display: Avatar, Table and Pagination.

The Time picker uses a themed in-page picker rather than browser-dependent native popup UI. Select uses the exposed-dropdown/listbox pattern; native HTML select remains appropriate only when platform-native behavior is explicitly preferred. Menu supports grouped actions, selected options, leading/supporting/trailing content and standard or vibrant color mapping. Accordion supports single or multiple expansion, controlled state and disabled items.

Application-shell components such as navigation bars, navigation rails and app bars are intentionally not duplicated as generic controls: their structure depends on the consuming product’s responsive information architecture. Carousels and complex list layouts belong in patterns when they express a specific content workflow rather than a universal control.
