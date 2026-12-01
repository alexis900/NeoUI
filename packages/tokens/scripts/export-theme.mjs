#!/usr/bin/env node

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { exportThemeCss, exportThemeJson } from '../src/theme-export.mjs';

const args = process.argv.slice(2);
let theme = 'all';
let format = 'css';
let input = fileURLToPath(new URL('../src/tokens.css', import.meta.url));

for (let index = 0; index < args.length; index += 1) {
  const arg = args[index];
  if (arg === '--theme') theme = args[++index] ?? theme;
  else if (arg === '--format') format = args[++index] ?? format;
  else if (arg === '--input') input = args[++index] ?? input;
  else if (arg === '--help' || arg === '-h') {
    process.stdout.write(
      'Usage: export-theme [--theme light|dark|all] [--format css|json] [--input tokens.css]\n',
    );
    process.exit(0);
  } else {
    process.stderr.write(`Unknown option: ${arg}\n`);
    process.exit(2);
  }
}

if (!['light', 'dark', 'all'].includes(theme)) {
  process.stderr.write(`Invalid theme ${theme}; expected light, dark or all\n`);
  process.exit(2);
}
if (!['css', 'json'].includes(format)) {
  process.stderr.write(`Invalid format ${format}; expected css or json\n`);
  process.exit(2);
}

const css = readFileSync(input, 'utf8');
process.stdout.write(format === 'json' ? exportThemeJson(css, theme) : exportThemeCss(css, theme));
