# Accessibility Guidelines

This document outlines the accessibility features and guidelines for the SwapMySkill landing page.

## Semantic HTML Structure

We use proper HTML elements to ensure semantic meaning:
- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` for page structure
- Proper heading hierarchy (h1-h6) to create content structure
- `<button>` for interactive elements
- `<a>` for links
- `<form>`, `<input>`, `<label>` for forms

## Keyboard Navigation

All interactive elements are accessible via keyboard:
- Tab order follows visual layout
- Focus indicators are visible for all interactive elements
- Escape key closes modals and dropdowns
- Enter/space activate buttons and links

## Screen Reader Support

- ARIA labels and roles where necessary
- Proper alt text for images
- Landmark regions for easy navigation
- Form labels associated with inputs
- Error messages announced to screen readers

## Color Contrast

We maintain a minimum contrast ratio of 4.5:1 for:
- Body text and background
- Interactive elements and their states
- Icons and their backgrounds

Dark mode also maintains proper contrast ratios.

## Focus Management

- Visible focus rings for all interactive elements
- Focus traps for modals
- Focus return after closing modals
- Skip navigation link for keyboard users

## Responsive Design

- Flexible layouts that work on all screen sizes
- Properly sized touch targets (minimum 44px)
- Zoom support up to 200%
- No horizontal scrolling

## Reduced Motion Support

We respect the `prefers-reduced-motion` media query:
- All animations can be disabled
- Smooth scrolling can be turned off
- Transitions are simplified or removed

## Testing

We test with:
- Keyboard-only navigation
- Screen readers (NVDA, VoiceOver)
- High contrast mode
- Zoom up to 200%
- Various screen sizes
- Different browsers

## WCAG Compliance

We aim for WCAG 2.1 AA compliance:
- Perceivable: Text alternatives, adaptable layouts, distinguishable content
- Operable: Keyboard accessible, enough time, seizures and physical reactions
- Understandable: Readable content, predictable navigation, input assistance
- Robust: Compatible with current and future user tools

## Implementation Examples

### Focus Styles
```css
.focus-ring {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.focus-ring:focus:not(:focus-visible) {
  outline: none;
}
```

### Semantic Navigation
```tsx
<nav aria-label="Main navigation">
  <ul>
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About</a></li>
  </ul>
</nav>
```

### Accessible Button
```tsx
<button 
  onClick={handleClick}
  aria-expanded={isOpen}
  aria-controls="menu"
>
  Menu
</button>
```

### Proper Form Labels
```tsx
<label htmlFor="email">Email Address</label>
<input 
  type="email" 
  id="email" 
  name="email"
  required 
  aria-describedby="email-error"
/>
```