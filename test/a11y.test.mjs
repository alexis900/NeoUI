import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { after, before, describe, it } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

const require = createRequire(import.meta.url);
const axe = require('axe-core');

let server;
let Catalog;

before(async () => {
  server = await createServer({
    configFile: false,
    root: new URL('..', import.meta.url).pathname,
    server: { middlewareMode: true },
    appType: 'custom',
  });
  ({ Catalog } = await server.ssrLoadModule('./catalog/Catalog.tsx'));
});

after(async () => {
  await server?.close();
});

function renderDocument() {
  const markup = renderToStaticMarkup(React.createElement(Catalog));
  const dom = new JSDOM(
    `<!doctype html><html lang="en"><head><title>NeoUI catalog</title></head><body>${markup}</body></html>`,
    { runScripts: 'outside-only', pretendToBeVisual: true, url: 'http://localhost/' },
  );
  dom.window.eval(axe.source);
  return dom;
}

describe('catalog accessibility', () => {
  it('renders the whole catalog without critical or serious axe violations', async () => {
    const dom = renderDocument();
    const results = await dom.window.axe.run(dom.window.document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      rules: {
        // jsdom has no layout, so computed colors cannot be resolved. The
        // token contrast test covers this rule instead.
        'color-contrast': { enabled: false },
      },
    });

    const blocking = results.violations.filter(
      (violation) => violation.impact === 'critical' || violation.impact === 'serious',
    );
    const report = blocking
      .map(
        (violation) =>
          `${violation.id} (${violation.impact}): ${violation.help}\n  ${violation.nodes
            .map((node) => node.target.join(' '))
            .join('\n  ')}`,
      )
      .join('\n');

    assert.equal(blocking.length, 0, `axe violations:\n${report}`);
    dom.window.close();
  });
});
