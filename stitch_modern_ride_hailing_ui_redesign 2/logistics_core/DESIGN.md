---
name: Logistics Core
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#4d4635'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#7f7662'
  outline-variant: '#d0c6ae'
  surface-tint: '#735c00'
  primary: '#735c00'
  on-primary: '#ffffff'
  primary-container: '#fcd34d'
  on-primary-container: '#715b00'
  inverse-primary: '#eac33e'
  secondary: '#515f72'
  on-secondary: '#ffffff'
  secondary-container: '#d2e1f7'
  on-secondary-container: '#556477'
  tertiary: '#005ac2'
  on-tertiary: '#ffffff'
  tertiary-container: '#c7d7ff'
  on-tertiary-container: '#0059c0'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffe086'
  primary-fixed-dim: '#eac33e'
  on-primary-fixed: '#231b00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#d5e4fa'
  secondary-fixed-dim: '#b9c8de'
  on-secondary-fixed: '#0e1c2d'
  on-secondary-fixed-variant: '#3a485a'
  tertiary-fixed: '#d8e2ff'
  tertiary-fixed-dim: '#adc6ff'
  on-tertiary-fixed: '#001a42'
  on-tertiary-fixed-variant: '#004395'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  title-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-md:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
  data-tabular:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  sidebar-width: 260px
  container-padding: 24px
  gutter-md: 16px
  stack-sm: 8px
  table-cell-padding: 12px 16px
---

## Brand & Style

This design system is engineered for high-performance logistics management. It prioritizes information density, operational clarity, and reliability. The visual language balances a technical, utility-driven aesthetic with modern interface patterns to reduce cognitive load for dispatchers and administrators.

The style is **Corporate / Modern** with a focus on structured data. It utilizes a clear visual hierarchy where functional zones are strictly defined by color: a deep, persistent navigation area for context, and a clean, high-contrast canvas for data-heavy operations. The tone is professional and authoritative, using subtle borders and intentional whitespace to organize complex information without sacrificing density.

## Colors

The palette is designed to differentiate between navigation, content, and action.

- **Primary Canvas (#F8FAFC):** A cool, light gray base that reduces eye strain while maintaining high contrast for text and data tables.
- **Persistent Sidebar (#051424):** A deep navy that anchors the interface and provides a clear boundary for global navigation.
- **Action Yellow (#FCD34D):** Used exclusively for primary call-to-actions, ensuring they are instantly discoverable.
- **Functional Accents:** Vibrant success, error, and warning colors are used for status chips and data indicators to allow for quick scanning of logistics health.

## Typography

This system uses **Inter** exclusively to leverage its exceptional legibility in data-dense environments. 

- **Data Readability:** For tables and numerical values, the `data-tabular` role uses tabular figures to ensure columns of numbers align vertically for easier comparison.
- **Hierarchy:** Headlines are bold and slightly tracked-in for a modern look, while labels use uppercase styling and increased letter spacing to differentiate metadata from body content.
- **Scale:** Sizes are kept compact (13px-14px for body) to maximize the amount of visible information on standard desktop resolutions.

## Layout & Spacing

The layout utilizes a **Fixed Sidebar + Fluid Canvas** model. 

- **Sidebar:** A persistent 260px left-hand navigation.
- **Grid:** A 12-column fluid grid system within the main canvas, allowing dashboard widgets and data tables to span variable widths (typically 4, 6, or 12 columns).
- **Density:** We utilize a tight 8px base unit. Data tables use a 12px vertical padding to maintain high density while ensuring click targets for rows remain accessible.
- **Responsiveness:** On smaller screens, the sidebar collapses to an icon-only rail (72px), and the 12-column grid reflows to a single column for data cards.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layering** and **Low-Contrast Outlines** rather than heavy shadows.

- **Level 0 (Base):** The primary canvas (#F8FAFC).
- **Level 1 (Cards/Tables):** White (#FFFFFF) surfaces with a subtle 1px border (#E2E8F0). No shadows are used here to keep the interface crisp.
- **Level 2 (Modals/Popovers):** White surfaces with a soft, diffused 8% black shadow (0px 4px 12px) to provide focus.
- **Contextual Depth:** The sidebar uses a deep color fill to create a perceived "underlay" effect, making the main content appear as the top-most functional layer.

## Shapes

The shape language is **Soft (0.25rem)**, emphasizing a professional and precise character.

- **Standard Elements:** Buttons, input fields, and chips use a 4px (0.25rem) radius.
- **Containers:** Large dashboard widgets and data cards use an 8px (0.5rem) radius to soften the larger blocks of white space.
- **Status Indicators:** Status chips for logistics (e.g., "In Transit", "Delivered") use a fully rounded/pill shape to distinguish them as non-interactive status indicators.

## Components

### Buttons
- **Primary:** Action Yellow (#FCD34D) with black text for maximum contrast.
- **Secondary:** White background with a 1px border (#E2E8F0) and navy text.
- **Ghost:** No background, navy text, used for less frequent actions like "Cancel" or "Export".

### Data Tables
- **Header:** Light gray background (#F1F5F9) with bold 11px uppercase labels.
- **Rows:** Subtle 1px bottom border. Hover state uses a very light tint (#F8FAFC) to highlight the active row.
- **Cells:** Use `data-tabular` typography for all numerical logistics data.

### Status Chips
- High-contrast, low-saturation backgrounds with high-saturation text (e.g., Light Green background with Dark Green text).
- Pill-shaped to stand out from rectangular data cells.

### Input Fields
- White background with a 1px #E2E8F0 border.
- On focus: Border changes to primary yellow or a soft blue, with a 2px outer glow.
- Labels are positioned above the field using `label-lg` typography.

### Sidebar Nav
- Active state: A vertical yellow bar on the left edge and a subtle background tint.
- Icons: Linear 20px icons with consistent stroke weights.