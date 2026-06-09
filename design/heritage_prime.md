---
name: Heritage Prime
colors:
  surface: '#fdf8ff'
  surface-dim: '#dcd6f5'
  surface-bright: '#fdf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f1ff'
  surface-container: '#f1ebff'
  surface-container-high: '#ebe5ff'
  surface-container-highest: '#e5dffe'
  on-surface: '#1c192f'
  on-surface-variant: '#464652'
  inverse-surface: '#312d45'
  inverse-on-surface: '#f4eeff'
  outline: '#777683'
  outline-variant: '#c7c5d3'
  surface-tint: '#5454af'
  primary: '#0f036d'
  on-primary: '#ffffff'
  primary-container: '#272480'
  on-primary-container: '#9191f1'
  inverse-primary: '#c2c1ff'
  secondary: '#bb0013'
  on-secondary: '#ffffff'
  secondary-container: '#e71520'
  on-secondary-container: '#fffbff'
  tertiary: '#181450'
  on-tertiary: '#ffffff'
  tertiary-container: '#2e2b66'
  on-tertiary-container: '#9794d6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c2c1ff'
  on-primary-fixed: '#0c006a'
  on-primary-fixed-variant: '#3c3b95'
  secondary-fixed: '#ffdad6'
  secondary-fixed-dim: '#ffb4ab'
  on-secondary-fixed: '#410002'
  on-secondary-fixed-variant: '#93000d'
  tertiary-fixed: '#e3dfff'
  tertiary-fixed-dim: '#c4c0ff'
  on-tertiary-fixed: '#16114e'
  on-tertiary-fixed-variant: '#42407c'
  background: '#fdf8ff'
  on-background: '#1c192f'
  surface-variant: '#e5dffe'
  accent-red-deep: '#B92026'
  surface-cream: '#F9F9FB'
  surface-navy-dark: '#1E1C2F'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  title-lg:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 30px
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  label-lg:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-md:
    fontFamily: Montserrat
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
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is engineered to project **Stability, Prestige, and Generational Wealth**. Targeting high-net-worth individuals and the aspiring middle class in Kenya, the visual language balances the traditional authority of real estate with modern investment efficiency.

The chosen style is **Corporate / Modern** with a focus on **Editorial Sophistication**. It utilizes expansive white space, a structured serif-led hierarchy, and high-quality architectural photography to establish immediate trust. The interface avoids "salesy" clutter in favor of a curated gallery-like experience that treats land and property as premium assets rather than commodities.

## Colors

The palette is anchored by **Primary Blue**, representing institutional reliability. **Dark Navy** and **Deep Charcoal Navy** are used for text and deep-layered backgrounds to create a sense of depth and exclusivity.

**Accent Red** is used sparingly and strategically for critical Call-to-Action (CTA) elements and urgent status indicators, ensuring high conversion without compromising the premium aesthetic. **Secondary Red** is reserved specifically for interactive hover states to provide subtle but clear feedback. The "surface-cream" neutral provides a softer, more luxurious background than pure white for property listing sections.

## Typography

This design system employs a classic typographic pairing. **Playfair Display** provides the editorial "High-End Real Estate" feel, used for headlines to evoke a sense of tradition and value. **Montserrat** offers a clean, geometric contrast for body text, ensuring high legibility for investment data and property specifications.

For marketing labels and small navigation items, Montserrat is used in uppercase with increased letter spacing to maintain a modern, professional look even at small scales.

## Layout & Spacing

The layout follows a **12-column fixed grid** for desktop, ensuring content remains centered and readable on ultra-wide monitors. On mobile, the system transitions to a single-column fluid layout with generous margins to prevent visual crowding.

Spacing is "airy" to reinforce the premium brand positioning. A substantial `section-gap` of 120px is used between major home page modules to give the property imagery and high-level messaging room to breathe.

## Elevation & Depth

Visual hierarchy is established through **Ambient Shadows** and **Tonal Layering**. Property cards use a very low-opacity, wide-spread shadow (`rgba(39, 36, 128, 0.08)`) to appear as if they are gently floating above the surface. 

Dark sections (using Dark Navy) should not use shadows; instead, depth is created by placing secondary surfaces with a slightly lighter tint. Background blurs are used exclusively for navigation bars to maintain legibility while scrolling over vibrant property photography.

## Shapes

The shape language uses **Rounded** corners (0.5rem / 8px) to soften the professional aesthetic, making the brand feel "Premium but accessible." 

Card containers and input fields utilize this standard radius. Buttons may occasionally use a fully pill-shaped (rounded-full) style for prominent floating CTAs (like WhatsApp support), but standard UI buttons should remain consistently at the `rounded` level to maintain architectural alignment.

## Components

### Buttons
- **Primary:** Primary Blue background with white text. High-contrast, sharp Montserrat medium.
- **Investment CTA:** Accent Red background. Used only for "View Properties" or "Invest Now."
- **Ghost:** Transparent background with Primary Blue border. Used for secondary actions like "Learn More."

### Property Cards
Cards feature a full-bleed image at the top with an 8px radius. The content area below uses high-contrast typography: Playfair Display for the price and location, and Montserrat for the specs (e.g., acreage, distance from tarmac).

### Inputs & Forms
Form fields use a light gray border (#E2E8F0) that transitions to Primary Blue on focus. Labels are Montserrat Label-LG (uppercase) for a structured, institutional feel.

### Navigation
A clean, white background navbar with a subtle bottom shadow. The logo is centered or left-aligned, and the "Contact Us" CTA is emphasized with an Accent Red outline.

### Trust Signals
Include a "Verified" badge componentâa small, subtle gold or green seal placed on property images to reassure investors of land title authenticity.