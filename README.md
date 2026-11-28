# NeoUI

NeoUI es la biblioteca de interfaz compartida del ecosistema Neo. Es código de build-time, no un servicio: no contiene rutas, clientes de API, autenticación, autorización, persistencia ni textos de producto.

**Estado:** 0.1.7, reescritura desde cero. La versión anterior está archivada en el tag `archive/0.1.0`.

## Paquetes

| Paquete | Contenido |
|---|---|
| `@neoui/tokens` | Tokens CSS en tres capas y contrato TypeScript, sin React |
| `@neoui/react` | Componentes React accesibles y estilos |

## Uso

```ts
import '@neoui/tokens/tokens.css';
import '@neoui/react/styles.css';
import { AppShell, Button, Table } from '@neoui/react';
```

Tema oscuro y densidad:

```html
<html data-theme="dark">
  <body>
    <div data-density="compact">...</div>
  </body>
</html>
```

La aplicación decide y persiste el tema. NeoUI no escribe en `localStorage` ni asume preferencias.

## Componentes

- **Layout:** `AppShell`, `Sidebar`, `SidebarGroup`, `SidebarItem`, `Header`, `PageHeader`, `Card`, `Stack`, `Grid`, `SkipLink`.
- **Formularios:** `Button`, `IconButton`, `TextField`, `TextAreaField`, `SelectField`, `Checkbox`, `RadioGroup`, `Switch`, `SearchField`, `PasswordField`, `Fieldset`, `FormActions`.
- **Datos:** `Table`, `DataTable`, `Pagination`, `Badge`, `Tag`, `Avatar`, `DescriptionList`, `EmptyState`.
- **Feedback:** `Alert`, `ToastProvider`, `useToast`, `Dialog`, `ConfirmDialog`, `Drawer`, `Tooltip`, `Spinner`, `Skeleton`, `LoadingState`, `Progress`.
- **Navegación:** `Breadcrumb`, `Tabs`, `Menu`, `MenuItem`.
- **Utilidad:** `VisuallyHidden`.

## Catálogo

`catalog/` contiene una página ejecutable con los componentes en contexto.

```sh
pnpm catalog        # servidor local con recarga
pnpm catalog:build  # build estático en dist-catalog/
```

El catálogo es también el sujeto de las pruebas de accesibilidad: `test/a11y.test.mjs` lo renderiza en jsdom y ejecuta axe sobre la página completa.

Incluye una referencia viva con props, teclado y estados de todos los componentes exportados (`catalog/reference.ts`).

### Regresión visual

Tres capturas del catálogo completo —claro, oscuro y compacto— se comparan en CI dentro de una imagen fija de Playwright. El umbral es 0,1 % de píxeles distintos con delta de color 0,15 y está documentado, junto al comando de actualización, en [test/visual/README.md](test/visual/README.md).

## Contrato

- Estado relevante controlado (`open`, `sort`, `activeId`, `selectedIds`).
- Sin router, fetching, estado de servidor ni i18n.
- Toda copia visible llega por props.
- Accesibilidad: nombres ARIA, foco gestionado, teclado, `aria-live` y contraste AA.
- Clases CSS `neo-*`; sin CSS-in-JS.

## Desarrollo

Requiere Node.js 24 o superior y pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm test
```

`pnpm check` ejecuta build y tests.

## Consumo desde una aplicación

Fijar el repositorio como submódulo en un tag revisado:

```sh
git submodule add https://github.com/alexis900/NeoUI.git vendor/neoui
```

Añadir `vendor/neoui/packages/*` a los workspaces, declarar `@neoui/tokens` y `@neoui/react` en las dependencias con la misma versión y compilar desde fuente antes del build de la aplicación:

```sh
tsc -b vendor/neoui/packages/tokens vendor/neoui/packages/react
```

Actualizar NeoUI es un PR propio con sus pruebas. No se edita el código del submódulo desde la aplicación.

## Reglas

- No se añaden componentes sin una necesidad real de un consumidor.
- Un token nuevo actualiza `neoTokens`, `tokens.css` y el test de contrato.
- Los cambios incompatibles suben la versión menor mientras sea 0.x.
- NeoUI no depende de NeoID ni de otros productos Neo.

## Seguridad

Para reportar una vulnerabilidad, consulta [SECURITY.md](SECURITY.md). No abras una issue pública.

## Licencia

Apache License 2.0. Consulta [LICENSE](LICENSE). Las dependencias conservan sus licencias.
