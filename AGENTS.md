# NeoUI repository guide

NeoUI owns shared visual tokens and generic React components for Neo applications. It must not own product routing, API access, authentication policy, persistence, or translated user-facing copy.

## Packages

- `packages/tokens` is framework-neutral: CSS variables plus a TypeScript token contract. Keep React out of it.
- `packages/react` depends on `@neoui/tokens` and declares React as a peer dependency.

## Commands

Run from the repository root:

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm catalog:check
pnpm catalog:build
pnpm test
```

Keep both package versions in sync; bump them together for a release. Consumers pin a reviewed tag through a Git submodule and compile from source.

## Boundaries

- NeoUI is build-time code, never a runtime service.
- No routes, API clients, session handling, authorization, persistence, business state, or product copy.
- No dependency on NeoID, NeoHub, or any other Neo product.
- All visible text is supplied by the consumer through props.
- Applications must not fork or locally edit NeoUI source.

## Tokens

- Three layers: primitive (`--neo-primitive-*`, private), semantic (public), component.
- The public contract is `neoTokens` in `packages/tokens/src/index.ts`.
- Every token in `neoTokens` must exist in `tokens.css`; the test suite enforces it.
- Dark theme via `[data-theme="dark"]`; density via `[data-density]`.
- Do not hardcode colors in component CSS when a semantic token exists.
- New or changed tokens require updated contrast checks and documentation.

## Components

- Controlled state for anything meaningful (`open`, `sort`, `activeId`, `selectedIds`).
- No router, data fetching, form libraries, or i18n inside components.
- Accessibility is part of the contract: labels, names, focus management, keyboard, `aria-live`, visible focus, AA contrast.
- Prefer composition through slots over large configuration objects.
- CSS classes use the `neo-` prefix; no CSS-in-JS.
- A new component requires a real consumer need, tests, and documentation.

## Testing

- `node --test` with Vite SSR for rendered markup and token contracts.
- `test/contrast.test.mjs` parses `tokens.css`, resolves `var()` chains and asserts WCAG AA contrast for text pairs and non-text control boundaries in both themes.
- `test/a11y.test.mjs` renders the full catalog in jsdom and fails on any critical or serious axe violation; `color-contrast` is covered by the token test because jsdom has no layout.
- Keep `catalog/` rendering the real components: it is both documentation and the axe fixture.
- Add tests for every new component and every accessibility guarantee.
- Do not weaken tests to make a change pass; fix the component or document the limitation.

## Branches

- Short-lived branches per change (`feat/`, `fix/`, `docs/`, `test/`, `ci/`) merged into `main` through a pull request.
- If a phase needs several PRs integrated before publishing, open an optional phase branch (`dev/mN`) off `main`, land verified PRs there, and merge it back with a closing PR. Delete it afterwards.
- `main` must stay releasable at all times; never commit directly to it.

## Versioning and commits

- Semantic versioning: breaking changes bump the minor while in 0.x; a stable API produces 1.0.0.
- Conventional Commits: `feat(react): ...`, `fix(tokens): ...`, `docs: ...`, `test: ...`, `chore: ...`.
- Keep `CHANGELOG.md` updated in the same PR.
- One coherent change per commit; do not mix refactors with features.

## Pull requests

- State the consumer need, the component or token affected, and the accessibility impact.
- Include tests and, when visual behavior changes, screenshots in light and dark themes.
- Update the README or package README when the public API changes.

## Licencia

NeoUI se distribuye bajo Apache-2.0. No se incorpora código con una licencia incompatible; las dependencias conservan la suya.
