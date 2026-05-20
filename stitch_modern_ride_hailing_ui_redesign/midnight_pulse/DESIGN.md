---
name: Midnight Pulse
colors:
  surface: '#051424'
  surface-dim: '#051424'
  surface-bright: '#2c3a4c'
  surface-container-lowest: '#010f1f'
  surface-container-low: '#0d1c2d'
  surface-container: '#122131'
  surface-container-high: '#1c2b3c'
  surface-container-highest: '#273647'
  on-surface: '#d4e4fa'
  on-surface-variant: '#c6c6cd'
  inverse-surface: '#d4e4fa'
  inverse-on-surface: '#233143'
  outline: '#909097'
  outline-variant: '#45464d'
  surface-tint: '#bec6e0'
  primary: '#bec6e0'
  on-primary: '#283044'
  primary-container: '#0f172a'
  on-primary-container: '#798098'
  inverse-primary: '#565e74'
  secondary: '#ffe083'
  on-secondary: '#3c2f00'
  secondary-container: '#eec200'
  on-secondary-container: '#645000'
  tertiary: '#b9c7e0'
  on-tertiary: '#233144'
  tertiary-container: '#09182a'
  on-tertiary-container: '#738298'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#ffe083'
  secondary-fixed-dim: '#eec200'
  on-secondary-fixed: '#231b00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#d5e3fd'
  tertiary-fixed-dim: '#b9c7e0'
  on-tertiary-fixed: '#0d1c2f'
  on-tertiary-fixed-variant: '#3a485c'
  background: '#051424'
  on-background: '#d4e4fa'
  surface-variant: '#273647'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  title-lg:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  container-margin: 20px
  gutter: 16px
---

## Brand & Style

The design system establishes a premium, authoritative, and high-energy atmosphere tailored for a logistics and ride-hailing environment. It targets a modern urban audience that values efficiency, safety, and technological sophistication. 

The aesthetic is **Modern Minimalist with a Material 3 Foundation**, utilizing deep shadows and tonal layering to create a sense of physical space. By blending high-contrast utility with luxury-tier finishes, the UI feels both like a reliable tool and a premium service. Key visual traits include expansive dark surfaces, vibrant functional accents, and a "glass-on-canvas" approach for floating elements like map overlays and bottom sheets.

## Colors

This design system utilizes a **Dark-First Palette** to reduce eye strain during nighttime use and to provide a high-contrast backdrop for navigation.

- **Primary (#0F172A):** A deep, saturated navy used for primary surfaces, containers, and branding.
- **Secondary/Accent (#FACC15):** A vibrant yellow reserved for high-priority actions (CTAs), active states, and vehicle icons on the map.
- **Surface Hierarchy:** The background uses a near-black (#020617) to provide maximum depth, while cards and interactive surfaces use the Primary Navy or Slate tones to appear elevated.
- **Functional Colors:** Success and Error tokens are high-chroma variants to ensure immediate recognition against the dark UI.

## Typography

The typography system relies on **Inter** to provide a clean, neutral, and highly legible experience. 

- **Weight Strategy:** Use Bold (700) for headlines to create "stoppability" in the visual flow. Semi-bold (600) is used for component labels and titles to ensure they stand out against dark surfaces.
- **Contrast:** High-emphasis text uses White (#FFFFFF) or the Accent Yellow. Medium-emphasis text uses Slate-300 (#CBD5E1), and disabled or hint text uses Slate-500.
- **Scale:** On mobile, headlines scale down slightly to prevent awkward line breaks, ensuring that destination names and price points remain prominent.

## Layout & Spacing

The system follows a **Fluid Grid** model based on a 4px baseline. 

- **Mobile Layout:** A 4-column grid with 20px side margins. Elements typically span all 4 columns for readability.
- **Safe Areas:** Bottom sheets and floating action buttons (FABs) must respect device-specific safe areas (e.g., home indicator).
- **Rhythm:** Vertical spacing between cards is standardized at 16px (md). Internal padding for cards and bottom sheets is 24px (lg) to feel spacious and premium.
- **Map View:** Maps occupy the full viewport, with UI elements treated as "Floating Layers" rather than fixed containers.

## Elevation & Depth

This design system uses **Tonal Elevation** combined with **Subtle Glassmorphism** to define hierarchy.

- **Level 0 (Background):** Near-black (#020617). No shadow.
- **Level 1 (Cards):** Deep Navy (#0F172A). Low-opacity 1px stroke (White @ 5%) to define edges.
- **Level 2 (Overlays & Sheets):** Semi-transparent surfaces (Primary @ 85% opacity) with a 20px backdrop blur. This allows the map context to remain visible behind the UI.
- **Shadows:** Use large-radius, low-opacity shadows (Blur: 30px, Opacity: 40% of Black) to make floating map elements feel detached from the base map layer.

## Shapes

The shape language is defined by **Large Radii**, creating a soft and modern feel that balances the "tech" nature of the dark theme.

- **Standard Cards/Containers:** 16px radius (rounded-lg).
- **Bottom Sheets:** 24px or 32px top-only radius (rounded-xl) to emphasize their role as a container rising from the bottom.
- **Interactive Elements:** Buttons and Input Fields use a 12px radius for a distinct look that separates them from larger layout cards.
- **Map Markers:** Circular or pill-shaped to maintain a friendly, approachable aesthetic.

## Components

### Buttons
- **Primary:** Background: Accent Yellow (#FACC15); Text: Primary Navy (#0F172A); Weight: Bold.
- **Secondary:** Outline style; 1px stroke (Accent Yellow); Background: Transparent.
- **Floating Action Button (FAB):** Circular, Primary Navy background with a subtle glow or shadow.

### Bottom Sheets
- Should use a "Handle" indicator (40x4px, rounded pill) at the top.
- Backdrop must utilize a 20px blur to maintain focus on the sheet content while keeping the map visible.

### Input Fields
- **Default State:** Background: #1E293B; Border: none; Placeholder: Slate-400.
- **Focus State:** Border: 2px Solid Accent Yellow.

### Map & Markers
- **Map Style:** Custom dark-mode vector map. Roads should be Slate-800, water Deep Navy, and labels in light gray.
- **Vehicle Markers:** Custom vector icons of cars/tow trucks in Accent Yellow with a small white pulse animation to indicate "active" status.

### Status Chips
- Small, pill-shaped indicators for "Arriving," "Completed," or "Canceled" using high-chroma semantic colors with 10% opacity backgrounds and 100% opacity text.