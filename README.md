# NeoUI

NeoUI is the shared UI framework for Neo applications. It owns generic visual tokens, React controls, and accessibility behavior. Applications own their routes, product workflows, API clients, authorization, persistence, and translated copy.

## Packages

- `@neoui/core`: framework-neutral semantic design tokens and theme/density contracts. It has no React dependency.
- `@neoui/react`: typed React controls. React is a peer dependency; all user-facing text is supplied by the consuming application.

The CSS is explicit: import `@neoui/core/tokens.css` once, and import `@neoui/react/styles.css` when using the controls. Set `data-theme="dark"` for the dark theme and `data-neo-density="compact"` or `comfortable` on a container for density.

## Development

Requires Node.js 22 and pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm test
```

## Consume from another private application

Pin NeoUI as a Git submodule so each application records the exact framework revision it uses:

```sh
git submodule add https://github.com/alexis900/NeoUI.git vendor/neoui
```

Add `"vendor/neoui/packages/*"` to the consumer's npm `workspaces`, add `@neoui/core` and `@neoui/react` at the matching version to its dependencies, then run `npm install`. Before building the app, compile the pinned source from the consumer root with `tsc -b vendor/neoui/packages/core vendor/neoui/packages/react`; include that command in the app's build script. Import the CSS paths listed above. Upgrade by checking out a reviewed NeoUI tag in `vendor/neoui` and committing the updated submodule pointer.

NeoUI remains private and unpublished. This repository is the framework source of truth; product applications must not fork or edit the package source locally.
