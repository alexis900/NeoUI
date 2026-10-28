/** Supported NeoUI theme and density values. */
export type NeoTheme = 'light' | 'dark';
export type NeoDensity = 'comfortable' | 'compact';
export const neoBreakpoints = { sm: 480, md: 768, lg: 1024 } as const;

/** Semantic token names are the stable styling contract; values live in tokens.css. */
export const neoTokens = [
  'color-accent', 'color-accent-hover', 'color-accent-subtle',
  'color-success', 'color-warning', 'color-danger',
  'surface-canvas', 'surface-raised', 'surface-muted',
  'text-primary', 'text-secondary', 'text-muted',
  'border-default', 'border-strong',
  'space-1', 'space-2', 'space-3', 'space-4', 'space-6', 'space-8',
  'radius-sm', 'radius-md', 'radius-lg', 'radius-xl',
  'shadow-sm', 'shadow-md', 'shadow-lg',
  'motion-fast', 'motion-normal', 'font-sans', 'font-size-sm', 'font-size-md', 'font-size-lg',
  'breakpoint-sm', 'breakpoint-md', 'breakpoint-lg',
] as const;

export type NeoToken = (typeof neoTokens)[number];
