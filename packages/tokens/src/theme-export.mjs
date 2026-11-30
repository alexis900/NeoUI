/**
 * Theme export helpers.
 *
 * `tokens.css` is the single source of truth. These functions read it as text
 * and return CSS or JSON so the same tokens can be used by other applications,
 * design tools or documentation without duplicating the palette.
 */

/** @typedef {'light' | 'dark'} NeoThemeName */
/** @typedef {Record<NeoThemeName, Record<string, string>>} ThemeTokens */

const DARK_SELECTOR = /\[data-theme=['"]dark['"]\]/;

/**
 * Extracts every `--neo-*` custom property from the light and dark blocks.
 * @param {string} css
 * @returns {ThemeTokens}
 */
export function parseThemeCss(css) {
  /** @type {ThemeTokens} */
  const themes = { light: {}, dark: {} };
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const blocks = withoutComments.matchAll(/([^{}]+)\{([^{}]*)\}/g);
  for (const match of blocks) {
    const selector = match[1].trim();
    const body = match[2];
    /** @type {NeoThemeName | null} */
    let theme = null;
    if (selector === ':root') theme = 'light';
    else if (DARK_SELECTOR.test(selector)) theme = 'dark';
    if (!theme) continue;
    for (const declaration of body.split(';')) {
      const separator = declaration.indexOf(':');
      if (separator < 0) continue;
      const name = declaration.slice(0, separator).trim();
      const value = declaration.slice(separator + 1).trim();
      if (name.startsWith('--neo-') && value) {
        themes[theme][name] = value;
      }
    }
  }
  return themes;
}

/**
 * Renders the selected theme as CSS custom properties.
 * @param {string} css
 * @param {NeoThemeName | 'all'} [theme]
 * @returns {string}
 */
export function exportThemeCss(css, theme = 'all') {
  const themes = parseThemeCss(css);
  const blocks = [];
  if (theme === 'light' || theme === 'all') {
    blocks.push(renderBlock(':root', themes.light));
  }
  if (theme === 'dark' || theme === 'all') {
    blocks.push(renderBlock('[data-theme="dark"]', themes.dark));
  }
  if (blocks.length === 0) {
    throw new Error(`unknown theme ${theme}; expected light, dark or all`);
  }
  return `${blocks.join('\n\n')}\n`;
}

/**
 * Renders the selected theme as JSON.
 * @param {string} css
 * @param {NeoThemeName | 'all'} [theme]
 * @returns {string}
 */
export function exportThemeJson(css, theme = 'all') {
  const themes = parseThemeCss(css);
  if (theme === 'light') return `${JSON.stringify(themes.light, null, 2)}\n`;
  if (theme === 'dark') return `${JSON.stringify(themes.dark, null, 2)}\n`;
  if (theme === 'all') return `${JSON.stringify(themes, null, 2)}\n`;
  throw new Error(`unknown theme ${theme}; expected light, dark or all`);
}

function renderBlock(selector, tokens) {
  const lines = Object.entries(tokens).map(([name, value]) => `  ${name}: ${value};`);
  return `${selector} {\n${lines.join('\n')}\n}`;
}
