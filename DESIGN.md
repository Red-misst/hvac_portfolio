---
name: Cold Precision
colors:
  surface: '#101416'
  surface-dim: '#101416'
  surface-bright: '#363a3c'
  surface-container-lowest: '#0b0f11'
  surface-container-low: '#191c1e'
  surface-container: '#1d2022'
  surface-container-high: '#272a2d'
  surface-container-highest: '#323538'
  on-surface: '#e0e3e6'
  on-surface-variant: '#bdc8cd'
  inverse-surface: '#e0e3e6'
  inverse-on-surface: '#2d3133'
  outline: '#879397'
  outline-variant: '#3e484c'
  surface-tint: '#6dd4f1'
  primary: '#7ae0fd'
  on-primary: '#003641'
  primary-container: '#5bc4e0'
  on-primary-container: '#004f5f'
  inverse-primary: '#00687b'
  secondary: '#c6c6c7'
  on-secondary: '#2f3132'
  secondary-container: '#454748'
  on-secondary-container: '#b4b5b6'
  tertiary: '#d1d2d6'
  on-tertiary: '#2e3134'
  tertiary-container: '#b5b7bb'
  on-tertiary-container: '#45484b'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#afecff'
  primary-fixed-dim: '#6dd4f1'
  on-primary-fixed: '#001f27'
  on-primary-fixed-variant: '#004e5d'
  secondary-fixed: '#e2e2e3'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1d'
  on-secondary-fixed-variant: '#454748'
  tertiary-fixed: '#e1e2e6'
  tertiary-fixed-dim: '#c5c6ca'
  on-tertiary-fixed: '#191c1f'
  on-tertiary-fixed-variant: '#44474a'
  background: '#101416'
  on-background: '#e0e3e6'
  surface-variant: '#323538'
typography:
  display-lg:
    fontFamily: Syne
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Syne
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Syne
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Syne
    fontSize: 20px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  data-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
spacing:
  unit: 4px
  gutter: 24px
  margin-edge: 40px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  container-max: 1440px
---

## Brand & Style
The design system embodies the intersection of industrial ruggedness and high-tech climate control. It is built for an authoritative audience that values technical mastery and "Texas grit"—a persona that is unyielding, professional, and premium. 

The visual style is **Industrial Minimalism**. It prioritizes high-contrast legibility, structural integrity, and an uncompromising rejection of soft or decorative elements. The UI should feel like a custom-engineered piece of hardware: functional, cold to the touch, and built to withstand high-pressure environments. Whitespace is used not for "airiness," but as a tool for mechanical focus and hierarchical clarity.

## Colors
The palette is rooted in the "Deep Charcoal" of industrial steel and the "Ice Blue" of high-performance cooling.

- **Primary Background (#0F1112):** Used for the base canvas to establish a heavy, grounded presence.
- **Secondary Surface (#1A1D1F):** Used for cards, sidebars, and elevated containers to create subtle depth without shadows.
- **Accent (#5BC4E0):** "Ice Blue" is used sparingly for critical actions, active states, and data highlights.
- **Structural Lines (#2A2D30):** This is the core of the aesthetic. Borders and dividers define the grid and separate content with hair-line precision.
- **Typography:** Primary text uses a crisp off-white for maximum contrast against the charcoal base, while muted text provides a secondary hierarchy for metadata and labels.

## Typography
The typographic system uses three distinct families to categorize information types:

1.  **Syne (Headlines):** Wide and geometric. Used for brand-level messaging and section titles. It communicates the "Texas grit" through its bold, expansive stance.
2.  **Inter (Body):** The workhorse. Used for descriptions, long-form content, and general interface text. It ensures high readability and a clean, modern feel.
3.  **JetBrains Mono (Technical/Data):** Used for all numerical data, status indicators, and labels. It reinforces the engineering/HVAC theme, making every metric feel like a readout from a high-end control panel.

All headlines should favor a tight line-height and occasionally use uppercase for a more imposing presence.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy built on a 4px baseline unit. 

- **Grid:** Use a 12-column grid for desktop with 24px gutters. Content should be strictly aligned to these columns to maintain a "blueprint" aesthetic.
- **Margins:** Generous outer margins (40px+) emphasize the premium nature of the brand, preventing the UI from feeling cluttered.
- **Mobile:** Transition to a 4-column grid. Reduce vertical stacking gaps, but maintain the 24px edge margin to keep the "precision" feel on smaller screens.
- **Alignment:** Every element must align to the structural grid. Use the "Structural Lines" color (#2A2D30) to create visible borders around main layout containers, mimicking a technical drawing.

## Elevation & Depth
In this design system, depth is achieved through **Tonal Layering and Sharp Outlines**, not shadows. 

- **Flat Stack:** Avoid drop shadows entirely. To elevate a component (like a modal or a card), change its background from the primary background color (#0F1112) to the secondary surface color (#1A1D1F).
- **Structural Borders:** Use 1px solid borders (#2A2D30) to define all interactive areas and containers. This creates a "blueprint" or "schematic" look.
- **Active State Elevation:** When an item is active or selected, use the Accent color (#5BC4E0) as a 2px "indicator line" or border rather than a glow.

## Shapes
The shape language is strictly **Sharp (0px roundedness)**. 

Every button, input field, card, and image container must have 90-degree corners. This evokes the rigidity of HVAC ducting, industrial machinery, and architectural blueprints. No exceptions are made for "softening" the UI; the precision of the sharp edge is a core brand pillar.

## Components

- **Buttons:** Rectangular with 0px radius.
    - *Primary:* Solid Ice Blue (#5BC4E0) with Black text. No hover transitions besides a brightness shift.
    - *Secondary:* Transparent with a 1px Ice Blue border. 
    - *Ghost:* Transparent with white text, using JetBrains Mono for a technical feel.
- **Inputs:** Dark charcoal backgrounds (#0F1112) with a 1px border (#2A2D30). On focus, the border changes to Ice Blue. Use JetBrains Mono for the input text.
- **Status Chips:** Small, rectangular labels. Use a small square icon (not a circle) next to the text to indicate status (e.g., a blue square for "Cooling").
- **Cards:** Defined by a 1px border (#2A2D30). Headers within cards should be separated by a horizontal 1px line.
- **Data Tables:** High-density, using JetBrains Mono. Use subtle vertical borders to create a column-heavy, "ledger" look.
- **Special Component - "The Gauge":** A custom-designed metric display using large Syne numbers and JetBrains Mono units (e.g., 68°F), framed by a rigid 1px border box.