import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import {
  exportThemeCss,
  exportThemeJson,
  parseThemeCss,
} from '../packages/tokens/src/theme-export.mjs';

const cssPath = new URL('../packages/tokens/src/tokens.css', import.meta.url);
const cliPath = fileURLToPath(
  new URL('../packages/tokens/scripts/export-theme.mjs', import.meta.url),
);

async function css() {
  return readFile(cssPath, 'utf8');
}

describe('theme export', () => {
  it('reads light and dark semantic tokens from tokens.css', async () => {
    const themes = parseThemeCss(await css());
    assert.equal(themes.light['--neo-color-accent'], 'var(--neo-primitive-green-700)');
    assert.equal(themes.dark['--neo-color-accent'], '#4fb79b');
    assert.ok(themes.light['--neo-surface-canvas']);
    assert.ok(themes.dark['--neo-surface-canvas']);
    assert.ok(themes.light['--neo-primitive-green-700']);
  });

  it('renders CSS for both themes', async () => {
    const output = exportThemeCss(await css());
    assert.match(output, /^:root \{/);
    assert.match(output, /\[data-theme="dark"\] \{/);
    assert.match(output, /--neo-color-accent: var\(--neo-primitive-green-700\);/);
  });

  it('renders JSON for a single theme and rejects unknown themes', async () => {
    const light = JSON.parse(exportThemeJson(await css(), 'light'));
    assert.equal(light['--neo-color-accent'], 'var(--neo-primitive-green-700)');
    assert.throws(() => exportThemeCss('', 'sepia'), /unknown theme/);
  });

  it('exposes the same output through the CLI', () => {
    const output = execFileSync(
      process.execPath,
      [cliPath, '--theme', 'dark', '--format', 'json'],
      { encoding: 'utf8' },
    );
    const dark = JSON.parse(output);
    assert.equal(dark['--neo-color-accent'], '#4fb79b');
  });
});
