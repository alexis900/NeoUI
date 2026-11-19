import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const CSS = fileURLToPath(new URL('../packages/tokens/src/tokens.css', import.meta.url));

function declarationBlocks(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  return [...clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((match) => ({
    selectors: (match[1] ?? '').split(',').map((selector) => selector.trim()),
    body: match[2] ?? '',
  }));
}

function declarations(body) {
  const result = new Map();
  for (const match of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    result.set(match[1], match[2].trim());
  }
  return result;
}

function variablesFor(blocks, selector) {
  const result = new Map();
  for (const block of blocks) {
    if (!block.selectors.includes(selector)) continue;
    for (const [name, value] of declarations(block.body)) result.set(name, value);
  }
  return result;
}

function resolve(value, variables, depth = 0) {
  if (depth > 12) throw new Error(`Cannot resolve token value: ${value}`);
  return value
    .replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^)]+))?\)/g, (_match, name, fallback) => {
      const found = variables.get(name);
      if (found === undefined) {
        if (fallback) return resolve(fallback.trim(), variables, depth + 1);
        throw new Error(`Unknown token ${name}`);
      }
      return resolve(found, variables, depth + 1);
    })
    .trim();
}

function channelsOf(value, variables) {
  const hex = resolve(value, variables);
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex);
  if (!match) throw new Error(`Not a hex color: ${hex}`);
  let digits = match[1];
  if (digits.length === 3) {
    digits = digits
      .split('')
      .map((digit) => digit + digit)
      .join('');
  }
  return [0, 2, 4].map((offset) => parseInt(digits.slice(offset, offset + 2), 16) / 255);
}

function relativeLuminance(value, variables) {
  const [r, g, b] = channelsOf(value, variables).map((channel) =>
    channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground, background, variables) {
  const first = relativeLuminance(foreground, variables);
  const second = relativeLuminance(background, variables);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

const TEXT_PAIRS = [
  ['text-primary', 'surface-canvas'],
  ['text-primary', 'surface-raised'],
  ['text-secondary', 'surface-raised'],
  ['text-muted', 'surface-raised'],
  ['color-accent-contrast', 'color-accent'],
  ['color-success', 'surface-raised'],
  ['color-warning', 'surface-raised'],
  ['color-danger', 'surface-raised'],
  ['color-info', 'surface-raised'],
];

const UI_PAIRS = [
  ['border-control', 'surface-raised'],
  ['border-focus', 'surface-raised'],
];

describe('token contrast', async () => {
  const blocks = declarationBlocks(await readFile(CSS, 'utf8'));
  const root = variablesFor(blocks, ':root');
  const dark = variablesFor(blocks, '[data-theme="dark"]');

  const themes = {
    light: root,
    dark: new Map([...root, ...dark]),
  };

  for (const [theme, variables] of Object.entries(themes)) {
    it(`keeps text readable in the ${theme} theme (AA)`, () => {
      for (const [foreground, background] of TEXT_PAIRS) {
        const fg = variables.get(`--neo-${foreground}`);
        const bg = variables.get(`--neo-${background}`);
        assert.ok(fg, `missing --neo-${foreground}`);
        assert.ok(bg, `missing --neo-${background}`);
        const ratio = contrast(fg, bg, variables);
        assert.ok(
          ratio >= 4.5,
          `${theme}: ${foreground} on ${background} is ${ratio.toFixed(2)}:1, expected >= 4.5:1`,
        );
      }
    });

    it(`keeps control boundaries visible in the ${theme} theme (AA non-text)`, () => {
      for (const [foreground, background] of UI_PAIRS) {
        const fg = variables.get(`--neo-${foreground}`);
        const bg = variables.get(`--neo-${background}`);
        assert.ok(fg, `missing --neo-${foreground}`);
        assert.ok(bg, `missing --neo-${background}`);
        const ratio = contrast(fg, bg, variables);
        assert.ok(
          ratio >= 3,
          `${theme}: ${foreground} on ${background} is ${ratio.toFixed(2)}:1, expected >= 3:1`,
        );
      }
    });
  }
});
