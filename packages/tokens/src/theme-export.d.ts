export type NeoThemeName = 'light' | 'dark';
export type ThemeTokens = Record<NeoThemeName, Record<string, string>>;

/** Reads the light and dark blocks of `tokens.css`. */
export function parseThemeCss(css: string): ThemeTokens;

/** Renders the selected theme as CSS custom properties. */
export function exportThemeCss(css: string, theme?: NeoThemeName | 'all'): string;

/** Renders the selected theme as JSON. */
export function exportThemeJson(css: string, theme?: NeoThemeName | 'all'): string;
