---
name: Champion's Gold Elite
colors:
  surface: '#fff8f2'
  surface-dim: '#e3d9ca'
  surface-bright: '#fff8f2'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fdf2e3'
  surface-container: '#f7ecde'
  surface-container-high: '#f2e7d8'
  surface-container-highest: '#ece1d2'
  on-surface: '#201b12'
  on-surface-variant: '#4f4634'
  inverse-surface: '#353026'
  inverse-on-surface: '#faefe0'
  outline: '#817662'
  outline-variant: '#d3c5ae'
  surface-tint: '#7a5900'
  primary: '#7a5900'
  on-primary: '#ffffff'
  primary-container: '#daa520'
  on-primary-container: '#553d00'
  inverse-primary: '#f6be3a'
  secondary: '#725b2a'
  on-secondary: '#ffffff'
  secondary-container: '#ffdfa1'
  on-secondary-container: '#79612f'
  tertiary: '#0c60a9'
  on-tertiary: '#ffffff'
  tertiary-container: '#73b0ff'
  on-tertiary-container: '#004279'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdea1'
  primary-fixed-dim: '#f6be3a'
  on-primary-fixed: '#261900'
  on-primary-fixed-variant: '#5c4300'
  secondary-fixed: '#ffdfa1'
  secondary-fixed-dim: '#e1c387'
  on-secondary-fixed: '#261a00'
  on-secondary-fixed-variant: '#584414'
  tertiary-fixed: '#d4e3ff'
  tertiary-fixed-dim: '#a4c9ff'
  on-tertiary-fixed: '#001c39'
  on-tertiary-fixed-variant: '#004883'
  background: '#fff8f2'
  on-background: '#201b12'
  surface-variant: '#ece1d2'
typography:
  display-xl:
    fontFamily: Anton
    fontSize: 80px
    fontWeight: '400'
    lineHeight: 88px
    letterSpacing: 0.02em
  headline-lg:
    fontFamily: Anton
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 52px
    letterSpacing: 0.01em
  headline-lg-mobile:
    fontFamily: Anton
    fontSize: 36px
    fontWeight: '400'
    lineHeight: 40px
  title-md:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style

This design system is engineered for the high-stakes world of elite sports tournaments. It captures the raw energy of the stadium while maintaining a "hall of fame" premium feel. The brand personality is aggressive yet sophisticated, focusing on the moment of victory and the prestige of the "Champions" title.

The visual style is a hybrid of **High-Contrast Bold** and **Tactile Premium**. While maintaining its aggressive edge, the system now utilizes a crisp, light-mode foundation to simulate a bright, high-noon stadium atmosphere or a pristine trophy gallery. It allows vibrant gold accents to pop with clarity against clean, sophisticated backgrounds. We employ subtle textures—such as high-resolution leather grains and grass micro-patterns—to ground the digital experience in the physical reality of the sport. The emotional response should be one of ambition, clarity, and ultimate triumph.

## Colors

The palette is anchored in a light, high-clarity foundation to ensure a premium, editorial feel.

- **Muted Gold (#C69302):** The primary brand color. Used for key highlights, icons, and primary calls to action. It represents refined victory.
- **Aged Bronze (#8D7440):** A secondary metallic tone used in gradients and accents to provide depth and a prestigious feel.
- **Sport Blue (#73B0FF):** A tertiary accent color used for secondary data points or specific "Live" indicators to provide a cool contrast to the warm golds.
- **Warm Grey (#7E766A):** The neutral anchor used for borders, secondary text, and surface treatments to maintain a sophisticated, earthy undertone.

Gradients should transition from the aged bronze to the muted gold at a 45-degree angle to simulate light reflecting off polished metal.

## Typography

The typography strategy relies on the tension between the condensed, aggressive **Anton** for headlines and the ultra-clean, technical **Hanken Grotesk** for data and body text. 

**Anton** should always be used in uppercase for display purposes to mimic sports jerseys and stadium signage. **JetBrains Mono** is introduced for technical details (dates, prize amounts, coordinates) to provide a "broadcast data" feel. 

Large display titles should occasionally utilize a "Gold Stroke" effect—where the text is transparent with a thin gold outline—to add layer complexity without sacrificing readability against the light background.

## Layout & Spacing

The design system utilizes a **12-column Fluid Grid** for desktop and a **4-column grid** for mobile. The spacing rhythm is based on an 8px base unit, ensuring a mathematically consistent vertical rhythm.

Layouts should be high-impact, often breaking the grid with "hero" imagery (athletes, trophies) that overlaps multiple sections. We use aggressive margins (64px+) on desktop to create a focused, widescreen cinematic experience. Content reflow on mobile should prioritize "Data Cards"—stacking tournament info vertically while keeping the primary "Register" or "Watch" actions pinned to the bottom of the viewport.

## Elevation & Depth

Hierarchy is established through **Tonal Stacking** and **Precise Outlines**. 

In this light-mode environment, depth is achieved through subtle surface shifts and fine borders rather than heavy glows.
- **Surface Level 0:** The primary background with a subtle grain texture.
- **Surface Level 1 (Cards):** A pure white container with a 1px gold border at 30% opacity.
- **Surface Level 2 (Modals/Popovers):** Elevated surfaces with a soft, natural shadow to distinguish from the base layer.

Depth is further enhanced by using "Light Leaks"—soft, large-scale radial gradients of bronze (#8D7440) at 3% opacity placed behind primary content areas to add warmth and focus.

## Shapes

The shape language is **Sharp and Architectural**. To maintain the "aggressive" sports feel, we avoid soft curves. 

All primary buttons and containers utilize **0px (Sharp)** corners. This communicates precision, strength, and a modern edge. Where a distinction is needed for "interactive vs. static," we use a **45-degree chamfer (clipped corner)** rather than a radius. For example, the top-right corner of a card may be clipped to suggest a "ticket stub" or "industrial plate" aesthetic.

## Components

### Buttons
- **Primary:** Full gold gradient background with black Anton text. No border. Subtle dark shadow on hover to suggest elevation.
- **Secondary:** White background with a 2px solid gold border. Dark Hanken Grotesk text.

### Cards
Cards must feature a subtle "Stadium Turf" or "Brushed Metal" overlay texture at 5% opacity. The header of the card should be separated by a 1px gold divider.

### Inputs
Fields are light-themed with a bottom-only gold border (2px). On focus, the border expands to a full 1px gold frame with a very soft neutral inner shadow.

### Chips & Badges
Used for "Live," "Sold Out," or "Finals." These should use JetBrains Mono and a solid primary gold background with black text.

### Prize Displays
Specific "Achievement" components that use the 'Display XL' font size for the currency amount, paired with a laurel wreath icon or a gold medal vector asset.