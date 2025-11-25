// Design system utilities for consistent component styling

// Component variants mapping to our design tokens
export const buttonVariants = {
  primary: "bg-primary hover:bg-primary-hover text-primary-foreground",
  secondary: "bg-secondary hover:bg-secondary-hover text-secondary-foreground",
  accent: "bg-accent hover:bg-accent-hover text-accent-foreground",
  destructive: "bg-destructive hover:bg-destructive-hover text-destructive-foreground",
  outline: "border border-outlined hover:border-outlined-hover text-foreground",
  subtle: "bg-subtle hover:bg-subtle-hover text-foreground",
  ghost: "bg-ghost hover:bg-ghost-hover text-foreground",
  link: "text-primary hover:text-primary-hover underline-offset-4 hover:underline",
};

// Card variants
export const cardVariants = {
  default: "bg-surface text-surface-foreground border border-border rounded-lg shadow-sm",
  elevated: "bg-surface text-surface-foreground border border-border rounded-xl shadow-lg",
  outlined: "bg-transparent border border-outlined rounded-lg",
  filled: "bg-secondary text-secondary-foreground rounded-lg",
};

// Badge variants
export const badgeVariants = {
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  accent: "bg-accent text-accent-foreground",
  destructive: "bg-destructive text-destructive-foreground",
  outline: "border border-outlined text-foreground",
  subtle: "bg-subtle text-foreground",
};

// Text styles
export const textStyles = {
  headingXl: "font-roboto-flex text-4xl font-bold tracking-tight",
  headingLg: "font-roboto-flex text-3xl font-bold tracking-tight",
  headingMd: "font-roboto-flex text-2xl font-bold tracking-tight",
  headingSm: "font-roboto-flex text-xl font-bold tracking-tight",
  headingXs: "font-roboto-flex text-lg font-bold tracking-tight",
  bodyLg: "font-inter text-lg",
  bodyMd: "font-inter text-base",
  bodySm: "font-inter text-sm",
  bodyXs: "font-inter text-xs",
};

// Animation utilities
export const animations = {
  fadeIn: "animate-in fade-in duration-300",
  slideIn: "animate-in slide-in-from-bottom duration-300",
  scaleIn: "animate-in zoom-in-95 duration-200",
  bounce: "animate-bounce",
};

// Spacing scale
export const spacing = {
  xs: "space-x-1 space-y-1",
  sm: "space-x-2 space-y-2",
  md: "space-x-4 space-y-4",
  lg: "space-x-6 space-y-6",
  xl: "space-x-8 space-y-8",
};

// Border radius
export const borderRadius = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  full: "rounded-full",
};

// Shadow levels
export const shadows = {
  sm: "shadow-sm",
  md: "shadow",
  lg: "shadow-lg",
  xl: "shadow-xl",
  "2xl": "shadow-2xl",
};

// Focus ring for accessibility
export const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";