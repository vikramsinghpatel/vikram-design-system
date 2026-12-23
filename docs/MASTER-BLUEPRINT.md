# Vikram Design System — Master Blueprint

## Product vision

A standalone, code-first, multi-product design system. It is the shared foundation for current and future product interfaces, not a product-specific UI kit.

## Core principles

1. One shared component foundation; independent product identity.
2. Tailwind CSS first. Plain CSS only for requirements Tailwind cannot reasonably express. SCSS is excluded.
3. Semantic design tokens backed by CSS custom properties.
4. Light, dark and system appearance modes are first-class.
5. Components are accessible, responsive, documented and production-oriented.
6. The documentation portal consumes the same components that product applications consume.
7. Prefer composition and configuration over product-specific forks.
8. Scale through clear package boundaries, semantic versioning and documented migrations.

## Portal information architecture

- Overview
- Branding
  - Brand identity
  - Logo usage
  - Brand palettes
  - Product identity
  - Brand guidelines
- Foundations
  - Color
  - Typography
  - Iconography
  - Spacing and sizing
  - Layout and breakpoints
  - Borders and radius
  - Elevation
  - Motion
- Design tokens and themes
  - Core tokens
  - Semantic tokens
  - Brand themes
  - Light, dark and system modes
  - Theme playground
- Components
  - Actions
  - Forms and inputs
  - Navigation
  - Data display
  - Feedback and loading
  - Overlays
  - Layout
  - Advanced components
- Patterns
- Guidelines
- Developer resources
- Changelog

## Theme model

- Core tokens define raw design values.
- Semantic tokens define roles such as primary, background, surface, text, border and feedback.
- Product themes override selected semantic and brand tokens.
- Appearance modes provide light and dark values for semantic roles.
- System mode follows the operating system preference.
- Missing product overrides inherit from the shared default theme.
- Product theme changes must not affect other products.
- Accessibility requirements such as contrast, focus visibility and reduced motion are not optional brand overrides.

## Component standards

Every production component should define:
- Typed public API and sensible defaults.
- Variants and sizes only where useful.
- Disabled, loading, error, selected and other relevant states.
- Keyboard and screen-reader behaviour.
- Responsive behaviour where applicable.
- Theme-aware styling through semantic tokens.
- Live examples, code usage, API documentation and accessibility notes.

## Loading standards

- Skeletons for known content structures.
- Inline spinners for short action-level waits.
- Progress indicators when measurable progress exists.
- Skeletons support text, avatar, card, table, form and media shapes.
- Respect prefers-reduced-motion.
- Loading announcements must be handled by the containing experience; decorative skeleton shapes are hidden from assistive technology.

## Technology

- React + TypeScript + Vite for the portal.
- Tailwind CSS v4 for styling.
- CSS custom properties for runtime theme tokens.
- Google Material Symbols for iconography.
- Plain CSS only when required.
- SCSS is not used.
- Shared packages will be extracted after component and token boundaries are validated.

## Roadmap

1. Portal and repository foundation.
2. Brand, foundations and token engine.
3. Core component primitives.
4. Forms, navigation, feedback and data display.
5. Advanced components and composed patterns.
6. Interactive documentation and accessibility validation.
7. Package extraction, versioning and product integration.
8. Ongoing governance and ecosystem expansion.

## Current implementation status

Phase 1 foundation is being established. The current portal is a working scaffold, not a claim that the full design system is complete.
