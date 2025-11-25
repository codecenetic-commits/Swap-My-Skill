# SwapMySkill Design System

This document outlines the design system used in the SwapMySkill dashboard, including color palette, typography, component variants, and usage guidelines.

## Color Palette

We use a combination of Tailwind's Neutral and Slate color palettes with custom semantic tokens:

### Primary Colors (Blue-based)
- `--primary-50` to `--primary-950`: Blue shades
- Semantic tokens: `--primary`, `--primary-hover`, `--primary-foreground`

### Secondary Colors (Slate-based)
- `--secondary-50` to `--secondary-950`: Slate shades
- Semantic tokens: `--secondary`, `--secondary-hover`, `--secondary-foreground`

### Accent Colors (Violet-based)
- `--accent-50` to `--accent-950`: Violet shades
- Semantic tokens: `--accent`, `--accent-hover`, `--accent-foreground`

### Surface Colors (Neutral-based)
- `--surface-50` to `--surface-950`: Neutral shades
- Semantic tokens: `--surface`, `--surface-foreground`

### Component-Specific Tokens
- `--muted`: For muted backgrounds and text
- `--outlined`: For outlined components and borders
- `--subtle`: For subtle interactive elements
- `--ghost`: For ghost-style buttons
- `--destructive`: For destructive actions
- `--interactive`: For interactive elements
- `--emphasis`: For emphasized content
- `--soft`: For soft backgrounds
- `--solid`: For solid fills
- `--neutral`: For neutral elements
- `--contrast`: For high-contrast text

## Typography

We use three main font families:

1. **Inter**: Primary font for body text and UI elements
2. **Roboto Flex**: For headings and display text
3. **Plus Jakarta Sans**: As a secondary option

### Text Styles
- `headingXl`: 4xl, bold, Roboto Flex
- `headingLg`: 3xl, bold, Roboto Flex
- `headingMd`: 2xl, bold, Roboto Flex
- `headingSm`: xl, bold, Roboto Flex
- `headingXs`: lg, bold, Roboto Flex
- `bodyLg`: lg, Inter
- `bodyMd`: base, Inter
- `bodySm`: sm, Inter
- `bodyXs`: xs, Inter

## Component Variants

### Button Variants
- `primary`: Primary action buttons
- `secondary`: Secondary action buttons
- `accent`: Accent action buttons
- `destructive`: Destructive action buttons
- `outline`: Outlined buttons
- `subtle`: Subtle buttons
- `ghost`: Ghost-style buttons
- `link`: Link-style buttons

### Card Variants
- `default`: Standard card with border and shadow
- `elevated`: Card with stronger shadow
- `outlined`: Card with only border
- `filled`: Card with solid background

### Badge Variants
- `primary`: Primary badges
- `secondary`: Secondary badges
- `accent`: Accent badges
- `destructive`: Destructive badges
- `outline`: Outlined badges
- `subtle`: Subtle badges

## Animations

We use Framer Motion for animations:

- `fadeIn`: Fade in animation
- `slideIn`: Slide in from bottom
- `scaleIn`: Scale in animation
- `bounce`: Bounce animation

## Responsive Design

All components are designed to be responsive using Tailwind's responsive utilities:
- Mobile-first approach
- Responsive breakpoints: sm, md, lg, xl, 2xl
- Flexible grid layouts using `grid` and `flex` classes

## Dark Mode

Dark mode is supported through CSS variables:
- Automatic switching based on system preference
- Manual toggle through the ThemeProvider
- All components adapt to dark mode automatically

## Usage Guidelines

1. Always use semantic color tokens instead of direct color values
2. Use appropriate typography classes for headings and body text
3. Apply component variants consistently across the application
4. Use animations sparingly and purposefully
5. Test all components in both light and dark modes
6. Ensure responsive behavior on all screen sizes