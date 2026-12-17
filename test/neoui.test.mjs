import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

let server;
let ui;
let tokens;

before(async () => {
  server = await createServer({
    configFile: false,
    root: new URL('..', import.meta.url).pathname,
    server: { middlewareMode: true },
    appType: 'custom',
  });
  ui = await server.ssrLoadModule('./packages/react/src/index.ts');
  tokens = await server.ssrLoadModule('./packages/tokens/src/index.ts');
});

after(async () => {
  await server?.close();
});

function render(component) {
  return renderToStaticMarkup(component);
}

describe('forms', () => {
  it('associates label, hint, required state and validation error', () => {
    const html = render(
      React.createElement(ui.TextField, {
        label: 'Email',
        hint: 'Use your work address',
        error: 'Email is required',
        required: true,
        name: 'email',
      }),
    );
    assert.match(html, /<label[^>]+for="neo-field-/);
    assert.match(html, /required=""/);
    assert.match(html, /aria-required="true"/);
    assert.match(html, /aria-invalid="true"/);
    assert.match(html, /aria-describedby="neo-field-[^"]+-hint neo-field-[^"]+-error"/);
    assert.match(html, /neo-field__error/);
  });

  it('keeps password visibility behind an accessible control', () => {
    const html = render(
      React.createElement(ui.PasswordField, {
        label: 'Password',
        showLabel: 'Show password',
        hideLabel: 'Hide password',
        name: 'password',
      }),
    );
    assert.match(html, /type="password"/);
    assert.match(html, /aria-pressed="false"/);
    assert.match(html, /aria-controls="neo-field-/);
    assert.match(html, /Show password/);
  });

  it('exposes switch state through role and aria-checked', () => {
    const html = render(
      React.createElement(ui.Switch, {
        label: 'Require MFA',
        checked: true,
        onCheckedChange() {},
      }),
    );
    assert.match(html, /role="switch"/);
    assert.match(html, /aria-checked="true"/);
    assert.match(html, /aria-labelledby="neo-switch-/);
  });

  it('announces loading and disables repeated submission', () => {
    const html = render(
      React.createElement(ui.Button, { loading: true, loadingLabel: 'Saving' }, 'Save'),
    );
    assert.match(html, /disabled=""/);
    assert.match(html, /aria-busy="true"/);
    assert.match(html, /Saving/);
  });

  it('renders the reusable sign-in button with consumer-provided copy', () => {
    const html = render(
      React.createElement(ui.SignInButton, {
        label: 'Iniciar sesión con NeoID',
        onSignIn() {},
      }),
    );
    assert.match(html, /neo-sign-in-button/);
    assert.match(html, /neo-button--primary/);
    assert.match(html, /type="button"/);
    assert.match(html, /Iniciar sesión con NeoID/);
    assert.doesNotMatch(html, /<svg/);

    const loading = render(
      React.createElement(ui.SignInButton, {
        label: 'Iniciar sesión con NeoID',
        loading: true,
        loadingLabel: 'Redirigiendo a NeoID',
        onSignIn() {},
      }),
    );
    assert.match(loading, /disabled=""/);
    assert.match(loading, /aria-busy="true"/);
    assert.match(loading, /Redirigiendo a NeoID/);
  });
});

describe('layout', () => {
  it('renders application landmarks and the active navigation item', () => {
    const html = render(
      React.createElement(
        ui.AppShell,
        {
          header: React.createElement(ui.Header, null, 'NeoID'),
          sidebar: React.createElement(
            ui.Sidebar,
            { label: 'Primary' },
            React.createElement(
              ui.SidebarGroup,
              { label: 'Organization' },
              React.createElement(ui.SidebarItem, { href: '/admin', active: true }, 'Members'),
            ),
          ),
          openNavigationLabel: 'Open navigation',
          closeNavigationLabel: 'Close navigation',
        },
        React.createElement('h1', null, 'Members'),
      ),
    );
    assert.match(html, /<main[^>]+id="neo-main"/);
    assert.match(html, /<nav[^>]+aria-label="Primary"/);
    assert.match(html, /aria-current="page"/);
    assert.match(html, /aria-controls="neo-sidebar"/);
    assert.match(html, /aria-expanded="false"/);
  });

  it('gives the menu trigger an accessible name and expanded state', () => {
    const html = render(
      React.createElement(
        ui.Menu,
        { label: 'AD', triggerLabel: 'Account menu' },
        React.createElement(ui.MenuItem, null, 'Sign out'),
      ),
    );
    assert.match(html, /aria-label="Account menu"/);
    assert.match(html, /aria-haspopup="menu"/);
    assert.match(html, /aria-expanded="false"/);
  });

  it('renders the brand lockup and the account menu', () => {
    const brand = render(
      React.createElement(ui.Brand, { name: 'NeoDNS', tagline: 'DNS zones' }),
    );
    assert.match(brand, /neo-brand__mark/);
    assert.match(brand, /neo-brand__name[^>]*>NeoDNS/);
    assert.match(brand, /neo-brand__tagline[^>]*>DNS zones/);

    const menu = render(
      React.createElement(ui.AccountMenu, {
        name: 'Ada Lovelace',
        email: 'ada@example.test',
        triggerLabel: 'Account menu',
        accountLabel: 'Account settings',
        onAccount() {},
        providerLabel: 'Open provider',
        onProvider() {},
        signOutLabel: 'Sign out',
        onSignOut() {},
      }),
    );
    assert.match(menu, /aria-label="Account menu"/);
    assert.match(menu, /neo-account-menu__trigger/);
    assert.match(menu, /Ada Lovelace/);
    assert.match(menu, /ada@example\.test/);

    const openMenu = render(
      React.createElement(
        ui.Menu,
        {
          label: 'AD',
          triggerLabel: 'Account menu',
          defaultOpen: true,
        },
        React.createElement(ui.MenuItem, null, 'Account settings'),
        React.createElement(ui.MenuItem, { danger: true }, 'Sign out'),
      ),
    );
    assert.match(openMenu, /role="menu"/);
    assert.match(openMenu, /Account settings/);
    assert.match(openMenu, /neo-menu__item--danger/);

    const profile = render(
      React.createElement(ui.ProfileSummary, {
        details: [
          { term: 'Identity', description: 'Ada Lovelace' },
          { term: 'Email', description: 'ada@example.test' },
        ],
        permissionsLabel: 'Permissions',
        permissions: ['project.read', 'project.write'],
        notice: 'Managed upstream.',
      }),
    );
    assert.match(profile, /neo-profile-summary__heading[^>]*>Permissions/);
    assert.match(profile, /project\.read/);
    assert.match(profile, /Managed upstream\./);
  });

  it('renders release notes as a labelled read-only section', () => {
    const notes = render(
      React.createElement(ui.ReleaseNotes, {
        title: 'What changed in 0.2.3',
        markdown: '### Fixed\n- Publication recovery',
      }),
    );
    assert.match(notes, /class="neo-release-notes"/);
    assert.match(notes, /aria-labelledby="[^"]+"/);
    assert.match(notes, /What changed in 0\.2\.3/);
    assert.match(notes, /neo-release-notes__body/);
    assert.match(notes, /Publication recovery/);
  });

  it('renders breadcrumb current page and tabs semantics', () => {
    const breadcrumb = render(
      React.createElement(ui.Breadcrumb, {
        label: 'Breadcrumb',
        items: [{ label: 'Organizations', href: '/organizations' }, { label: 'Acme' }],
      }),
    );
    assert.match(breadcrumb, /aria-label="Breadcrumb"/);
    assert.match(breadcrumb, /aria-current="page"/);

    const tabs = render(
      React.createElement(ui.Tabs, {
        label: 'Sections',
        activeId: 'general',
        onChange() {},
        items: [
          { id: 'general', label: 'General', content: 'General panel' },
          { id: 'security', label: 'Security', content: 'Security panel' },
        ],
      }),
    );
    assert.match(tabs, /role="tablist"/);
    assert.match(tabs, /aria-selected="true"/);
    assert.match(tabs, /role="tabpanel"/);
    assert.match(tabs, /hidden=""/);
  });
});

describe('data', () => {
  it('renders sortable headers, selection and row state', () => {
    const html = render(
      React.createElement(ui.Table, {
        rows: [{ id: '1', name: 'Ada', role: 'Owner' }],
        columns: [
          { key: 'name', header: 'Name', sortable: true },
          { key: 'role', header: 'Role' },
        ],
        getRowId: (row) => row.id,
        caption: 'Members',
        sort: { key: 'name', direction: 'asc' },
        onSortChange() {},
        selectable: true,
        selectedIds: ['1'],
      }),
    );
    assert.match(html, /<caption[^>]*>Members<\/caption>/);
    assert.match(html, /aria-sort="ascending"/);
    assert.match(html, /aria-label="Select row 1"/);
    assert.match(html, /aria-selected="true"/);
    assert.match(html, /data-selected="true"/);
  });

  it('disables pagination at the edges and exposes the current page', () => {
    const html = render(
      React.createElement(ui.Pagination, {
        page: 1,
        pageCount: 3,
        onPageChange() {},
        previousLabel: 'Previous',
        nextLabel: 'Next',
        pageLabel: (page, count) => `Page ${page} of ${count}`,
      }),
    );
    assert.match(html, /disabled=""/);
    assert.match(html, /aria-current="page"/);
    assert.match(html, /Page 1 of 3/);
  });
});

describe('feedback', () => {
  it('names dialogs and requires caller-provided close text', () => {
    const html = render(
      React.createElement(
        ui.Dialog,
        { open: false, title: 'Edit member', closeLabel: 'Close dialog', onClose() {} },
        'Dialog content',
      ),
    );
    assert.match(html, /aria-labelledby="neo-dialog-/);
    assert.match(html, /Close dialog/);
    assert.match(html, /Dialog content/);
  });

  it('creates a live region for notifications', () => {
    const html = render(
      React.createElement(
        ui.ToastProvider,
        { regionLabel: 'Notifications', closeLabel: 'Dismiss' },
        React.createElement('div', null, 'App'),
      ),
    );
    assert.match(html, /role="region"/);
    assert.match(html, /aria-live="polite"/);
    assert.match(html, /aria-label="Notifications"/);
  });

  it('exposes progress and loading semantics', () => {
    const progress = render(React.createElement(ui.Progress, { value: 40, label: 'Upload' }));
    const loading = render(React.createElement(ui.LoadingState, { label: 'Loading members' }));
    assert.match(progress, /role="progressbar"/);
    assert.match(progress, /aria-valuenow="40"/);
    assert.match(loading, /aria-busy="true"/);
  });
});

describe('icons', () => {
  it('renders decorative theme icons without entering the tab order', () => {
    const names = [
      'EditIcon',
      'LayersIcon',
      'MoonIcon',
      'MoreIcon',
      'SettingsIcon',
      'ShieldIcon',
      'SunIcon',
      'UsersIcon',
    ];
    for (const name of names) {
      assert.equal(typeof ui[name], 'function', `${name} must be exported`);
      const html = render(React.createElement(ui[name]));
      assert.match(html, /aria-hidden="true"/);
      assert.match(html, /focusable="false"/);
      assert.match(html, /stroke="currentColor"/);
    }
  });
});

describe('auth', () => {
  it('composes the shared access layout with header and footer slots', () => {
    const html = render(
      React.createElement(
        ui.AuthLayout,
        {
          footer: React.createElement('span', null, 'Needs a role'),
        },
        React.createElement(ui.Brand, { name: 'NeoHub' }),
        React.createElement(ui.AuthHeader, {
          title: 'Iniciar sesión con NeoID',
          description: 'NeoHub delega la autenticación en NeoID.',
        }),
        React.createElement(ui.SignInButton, {
          label: 'Iniciar sesión con NeoID',
          onSignIn() {},
        }),
      ),
    );
    assert.match(html, /<main id="neo-main" class="neo-auth-layout"/);
    assert.match(html, /neo-auth-layout__card/);
    assert.match(html, /neo-auth-layout__header/);
    assert.match(html, /<h1>Iniciar sesión con NeoID<\/h1>/);
    assert.match(html, /<footer class="neo-auth-layout__footer">/);
    assert.match(html, /Needs a role/);
    assert.match(html, /neo-sign-in-button/);

    const embedded = render(
      React.createElement(ui.AuthLayout, { as: 'div' }, 'Embedded'),
    );
    assert.match(embedded, /<div class="neo-auth-layout">/);
    assert.doesNotMatch(embedded, /<main/);

    const withCorner = render(
      React.createElement(
        ui.AuthLayout,
        { corner: React.createElement('span', null, 'Corner control') },
        'Content',
      ),
    );
    assert.match(withCorner, /neo-auth-layout__corner/);
    assert.match(withCorner, /Corner control/);
  });
});

describe('theme', () => {
  it('renders a labelled toggle with consumer-provided copy for each resolved theme', () => {
    const light = render(
      React.createElement(
        ui.ThemeProvider,
        { theme: 'light' },
        React.createElement(ui.ThemeToggle, {
          labelToLight: 'Switch to light mode',
          labelToDark: 'Switch to dark mode',
        }),
      ),
    );
    assert.match(light, /aria-label="Switch to dark mode"/);
    assert.match(light, /neo-icon-button/);
    assert.match(light, /neo-button--tertiary/);
    assert.match(light, /M13\.5 9\.5/);
    assert.doesNotMatch(light, /aria-pressed/);

    const dark = render(
      React.createElement(
        ui.ThemeProvider,
        { theme: 'dark' },
        React.createElement(ui.ThemeToggle, {
          labelToLight: 'Switch to light mode',
          labelToDark: 'Switch to dark mode',
          size: 'sm',
        }),
      ),
    );
    assert.match(dark, /aria-label="Switch to light mode"/);
    assert.match(dark, /neo-button--sm/);
    assert.match(dark, /<circle cx="8" cy="8" r="2\.75"/);
  });

  it('requires a provider for theme controls', () => {
    assert.throws(
      () =>
        render(
          React.createElement(ui.ThemeToggle, {
            labelToLight: 'Light',
            labelToDark: 'Dark',
          }),
        ),
      /ThemeProvider/,
    );
  });

  it('updates the resolved theme and label when the application changes it', async () => {
    const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
      url: 'https://example.test/',
    });
    const previous = {
      window: globalThis.window,
      document: globalThis.document,
      act: globalThis.IS_REACT_ACT_ENVIRONMENT,
    };
    globalThis.window = dom.window;
    globalThis.document = dom.window.document;
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    try {
      const { createRoot } = await import('react-dom/client');
      const root = createRoot(dom.window.document.getElementById('root'));
      function Harness() {
        const [theme, setTheme] = React.useState('light');
        return React.createElement(
          ui.ThemeProvider,
          { theme, onThemeChange: setTheme },
          React.createElement(ui.ThemeToggle, {
            labelToLight: 'Switch to light mode',
            labelToDark: 'Switch to dark mode',
          }),
        );
      }

      await React.act(async () => {
        root.render(React.createElement(Harness));
      });
      assert.equal(dom.window.document.documentElement.dataset.theme, 'light');
      const toggle = dom.window.document.querySelector('button');
      assert.equal(toggle.getAttribute('aria-label'), 'Switch to dark mode');

      await React.act(async () => {
        toggle.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }));
      });
      assert.equal(dom.window.document.documentElement.dataset.theme, 'dark');
      assert.equal(
        dom.window.document.querySelector('button').getAttribute('aria-label'),
        'Switch to light mode',
      );

      await React.act(async () => {
        root.unmount();
      });
    } finally {
      if (previous.window === undefined) delete globalThis.window;
      else globalThis.window = previous.window;
      if (previous.document === undefined) delete globalThis.document;
      else globalThis.document = previous.document;
      if (previous.act === undefined) delete globalThis.IS_REACT_ACT_ENVIRONMENT;
      else globalThis.IS_REACT_ACT_ENVIRONMENT = previous.act;
      dom.window.close();
    }
  });
});

describe('tokens contract', () => {
  it('defines every public token and both themes', async () => {
    const css = await readFile(
      fileURLToPath(new URL('../packages/tokens/src/tokens.css', import.meta.url)),
      'utf8',
    );
    for (const token of tokens.neoTokens) {
      assert.match(css, new RegExp(`--neo-${token}:`), `missing token --neo-${token}`);
    }
    assert.match(css, /\[data-theme="dark"\]/);
    assert.match(css, /\[data-density="compact"\]/);
    assert.match(css, /--neo-control-height: 44px/);
  });

  it('keeps focus, reduced motion and component tokens in the stylesheet', async () => {
    const css = await readFile(
      fileURLToPath(new URL('../packages/react/src/styles.css', import.meta.url)),
      'utf8',
    );
    assert.match(css, /:focus-visible/);
    assert.match(css, /prefers-reduced-motion/);
    assert.match(css, /\.neo-checkbox[^\{]*\{[^}]*min-height: var\(--neo-control-height\)/);
    assert.match(css, /\.neo-button--primary/);
    assert.match(css, /\.neo-table__sort/);
  });

  it('keeps package versions aligned', async () => {
    const root = JSON.parse(
      await readFile(fileURLToPath(new URL('../package.json', import.meta.url)), 'utf8'),
    );
    const tokensPkg = JSON.parse(
      await readFile(fileURLToPath(new URL('../packages/tokens/package.json', import.meta.url)), 'utf8'),
    );
    const reactPkg = JSON.parse(
      await readFile(fileURLToPath(new URL('../packages/react/package.json', import.meta.url)), 'utf8'),
    );
    assert.equal(root.version, tokensPkg.version);
    assert.equal(root.version, reactPkg.version);
  });
});
