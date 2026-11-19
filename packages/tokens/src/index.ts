/** Supported NeoUI themes. Applied with `data-theme` on the root element. */
export type NeoTheme = 'light' | 'dark';

/** Supported densities. Applied with `data-density` on a container. */
export type NeoDensity = 'comfortable' | 'compact';

export const neoThemes = ['light', 'dark'] as const;
export const neoDensities = ['comfortable', 'compact'] as const;

/** Shared layout breakpoints in pixels. */
export const neoBreakpoints = { sm: 480, md: 768, lg: 1024 } as const;

/**
 * Public token contract. Primitive palette values are private to NeoUI;
 * applications consume only these semantic and control tokens.
 */
export const neoTokens = [
  'color-accent',
  'color-accent-hover',
  'color-accent-contrast',
  'color-accent-subtle',
  'color-success',
  'color-success-subtle',
  'color-warning',
  'color-warning-subtle',
  'color-danger',
  'color-danger-subtle',
  'color-info',
  'color-info-subtle',
  'surface-canvas',
  'surface-raised',
  'surface-muted',
  'surface-inverse',
  'text-primary',
  'text-secondary',
  'text-muted',
  'text-inverse',
  'border-default',
  'border-strong',
  'border-control',
  'border-focus',
  'control-height',
  'control-bg',
  'control-border',
  'control-radius',
  'control-padding-x',
  'space-1',
  'space-2',
  'space-3',
  'space-4',
  'space-6',
  'space-8',
  'space-12',
  'radius-sm',
  'radius-md',
  'radius-lg',
  'radius-xl',
  'shadow-sm',
  'shadow-md',
  'shadow-lg',
  'motion-fast',
  'motion-normal',
  'focus-ring',
  'font-sans',
  'font-mono',
  'font-size-xs',
  'font-size-sm',
  'font-size-md',
  'font-size-lg',
  'font-size-xl',
  'line-height-tight',
  'line-height-normal',
  'z-overlay',
  'z-toast',
] as const;

export type NeoToken = (typeof neoTokens)[number];

/** Builds the CSS custom property name for a token. */
export function neoToken(name: NeoToken): string {
  return `--neo-${name}`;
}
