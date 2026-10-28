# NeoUI repository guide

NeoUI owns shared frontend tokens and generic React components for Neo applications. It must not own product routing, API access, authentication policy, persistence, or translated user-facing copy.

## Packages and commands

- `packages/core` is framework-neutral; keep React out of it.
- `packages/react` may depend on `@neoui/core` and declares React as a peer dependency.
- Run `pnpm install --frozen-lockfile`, `pnpm build`, and `pnpm test` from the repository root.
- Keep package versions aligned until the release policy says otherwise. Consumer applications pin a reviewed tag/commit through their NeoUI submodule.
- Keep generated `dist/` artifacts out of source control. Consumers build from source as part of their workspace.

## Boundaries

NeoUI is build-time code, never a runtime service. Keep application-specific routes, domain state, backend/API contracts, authorization, persistence, and translations in each product. Do not add dependencies on NeoHub or other Neo products.
