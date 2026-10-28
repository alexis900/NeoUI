import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

let server;
let ui;
before(async () => {
  server = await createServer({ configFile: false, root: new URL('..', import.meta.url).pathname, server: { middlewareMode: true }, appType: 'custom' });
  ui = await server.ssrLoadModule('./packages/react/src/index.tsx');
});
after(async () => { await server?.close(); });

describe('NeoUI accessible component states', () => {
  it('associates labels, hints, required state and validation errors with a field', () => {
    const html = renderToStaticMarkup(React.createElement(ui.TextField, {
      label: 'Item name', hint: 'Use a short name', error: 'Name is required', required: true, name: 'name',
    }));
    assert.match(html, /<label[^>]+for="neo-field-/);
    assert.match(html, /required=""/);
    assert.match(html, /aria-required="true"/);
    assert.match(html, /aria-invalid="true"/);
    assert.match(html, /aria-describedby="neo-field-[^"]+-hint neo-field-[^"]+-error"/);
    assert.match(html, /neo-field__error/);
  });

  it('announces loading, disables repeated submission and leaves its label to the app', () => {
    const html = renderToStaticMarkup(React.createElement(ui.Button, { loading: true, loadingLabel: 'Saving item' }, 'Save'));
    assert.match(html, /disabled=""/);
    assert.match(html, /aria-busy="true"/);
    assert.match(html, /Saving item/);
  });

  it('uses status semantics and visible text for feedback and progress', () => {
    const alert = renderToStaticMarkup(React.createElement(ui.Alert, { tone: 'error' }, 'Unable to save'));
    const spinner = renderToStaticMarkup(React.createElement(ui.Spinner, { label: 'Loading items' }));
    assert.match(alert, /role="alert"/);
    assert.match(alert, /Unable to save/);
    assert.match(spinner, /role="status"/);
    assert.match(spinner, /aria-label="Loading items"/);
  });

  it('renders dialog naming and caller-provided close text', () => {
    const html = renderToStaticMarkup(React.createElement(ui.Dialog, { open: false, title: 'Edit item', closeLabel: 'Close editor', onClose() {} }, 'Dialog content'));
    assert.match(html, /aria-labelledby="[^"]+"/);
    assert.match(html, /Close editor/);
    assert.match(html, /Dialog content/);
  });

  it('provides semantic light/dark tokens and comfortable/compact density', async () => {
    const css = await readFile(fileURLToPath(new URL('../packages/core/src/tokens.css', import.meta.url)), 'utf8');
    const componentCss = await readFile(fileURLToPath(new URL('../packages/react/src/styles.css', import.meta.url)), 'utf8');
    assert.match(css, /--neo-surface-canvas/);
    assert.match(css, /\[data-theme="dark"\]/);
    assert.match(css, /\[data-neo-density="compact"\]/);
    assert.match(css, /--neo-control-min-height: 44px/);
    assert.match(css, /\[data-neo-density="compact"\][^{]*\{[^}]*--neo-control-min-height: 44px/);
    assert.match(componentCss, /\.neo-checkbox[^\{]*\{[^}]*min-height: var\(--neo-control-min-height\)/);
    assert.match(componentCss, /:focus-visible/);
    assert.match(componentCss, /prefers-reduced-motion/);
  });
});
