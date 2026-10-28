# NeoUI workspace packages

NeoUI packages are private npm workspaces and are not published to a registry.

- `@neoui/core` owns framework-neutral semantic tokens and theme/density contracts. It has no React dependency.
- `@neoui/react` owns reusable, typed React controls. Its strings and product behavior are supplied by the consuming application.

Import `@neoui/core/tokens.css` once in the application and `@neoui/react/styles.css` when using the controls. The React entry does not import CSS implicitly. The existing `data-theme="dark"` attribute selects the dark token set. Set `data-neo-density="compact"` or `comfortable` on a container to choose control density. Token custom properties (`--neo-*`) and classes (`neo-*`) are public API.
