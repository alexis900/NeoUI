# @neoui/tokens

Contrato visual de NeoUI. Sin React y sin lógica.

## Uso

```ts
import '@neoui/tokens/tokens.css';
```

Tema oscuro:

```html
<html data-theme="dark">
```

Densidad:

```html
<div data-density="compact">...</div>
```

La preferencia de tema la persiste la aplicación. NeoUI no escribe en `localStorage` ni asume `prefers-color-scheme`.

## Exportar

`@neoui/tokens/theme-export` lee `tokens.css` y devuelve CSS o JSON sin duplicar
la paleta. También está el CLI `pnpm --filter @neoui/tokens export-theme`.
Consulta el README principal para los ejemplos.

## Capas

- **Primitivas** (`--neo-primitive-*`): privadas de NeoUI.
- **Semánticas** (`--neo-color-*`, `--neo-surface-*`, `--neo-text-*`, `--neo-border-*`): contrato público.
- **Control** (`--neo-control-*`): base de los campos.

`neoTokens` enumera el contrato. Un test verifica que cada token declarado existe en CSS.

## Reglas

- No se consumen primitivas desde aplicaciones.
- Un token nuevo requiere actualizar `neoTokens`, `tokens.css` y el test.
- Los valores deben cumplir contraste AA en ambos temas.
