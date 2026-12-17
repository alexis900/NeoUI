# NeoUI

NeoUI es la biblioteca de interfaz compartida del ecosistema Neo. Es código de build-time, no un servicio: no contiene rutas, clientes de API, autenticación, autorización, persistencia ni textos de producto.

**Estado:** 0.2.0, reescritura desde cero. La versión anterior está archivada en el tag `archive/0.1.0`.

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

`ThemeProvider` aplica el tema seleccionado a `data-theme` en el documento y resuelve `system` con `prefers-color-scheme`; el estado y la persistencia siguen en la aplicación:

```tsx
import { ThemeProvider, ThemeToggle } from '@neoui/react';

<ThemeProvider theme={theme} onThemeChange={setTheme}>
  <ThemeToggle
    labelToLight="Cambiar a modo claro"
    labelToDark="Cambiar a modo oscuro"
  />
</ThemeProvider>
```

### Exportar el tema

`tokens.css` es la única fuente de verdad. `@neoui/tokens/theme-export` lo lee
sin duplicar la paleta:

```ts
import { readFile } from 'node:fs/promises';
import { exportThemeCss, exportThemeJson } from '@neoui/tokens/theme-export';

const css = await readFile('node_modules/@neoui/tokens/src/tokens.css', 'utf8');
console.log(exportThemeCss(css, 'dark'));
console.log(exportThemeJson(css, 'light'));
```

O por CLI:

```sh
pnpm --filter @neoui/tokens export-theme --theme dark --format css
pnpm --filter @neoui/tokens export-theme --theme all --format json
```

La exportación incluye primitivas y semánticas de `:root` y los overrides de
`[data-theme="dark"]`.

## Componentes

- **Layout:** `AppShell`, `Sidebar`, `SidebarGroup`, `SidebarItem`, `Header`, `Brand`, `PageHeader`, `Card`, `Stack`, `Grid`, `SkipLink`, `AuthLayout`, `AuthHeader`.
- **Formularios:** `Button`, `IconButton`, `SignInButton`, `TextField`, `TextAreaField`, `SelectField`, `Checkbox`, `RadioGroup`, `Switch`, `SearchField`, `PasswordField`, `Fieldset`, `FormActions`.
- **Datos:** `Table`, `DataTable`, `Pagination`, `Badge`, `Tag`, `Avatar`, `DescriptionList`, `EmptyState`.
- **Feedback:** `Alert`, `ToastProvider`, `useToast`, `Dialog`, `ConfirmDialog`, `Drawer`, `Tooltip`, `Spinner`, `Skeleton`, `LoadingState`, `Progress`.
- **Navegación:** `Breadcrumb`, `Tabs`, `Menu`, `MenuItem`, `AccountMenu`.
- **Cuenta:** `ProfileSummary` para detalles, permisos y aviso de solo lectura.
  `SignInButton` encapsula el inicio de sesión delegado y recibe `label` y `onSignIn` del consumidor.
- **Utilidad:** `VisuallyHidden`, `ThemeProvider`, `useTheme`, `ThemeToggle`.
- **Iconos:** `SunIcon`, `MoonIcon`, `SettingsIcon`, `UsersIcon`, `MoreIcon`, `EditIcon`, `ShieldIcon`, `LayersIcon`.

`ThemeProvider` recibe el tema controlado por la aplicación (`light`, `dark` o `system`), aplica
`data-theme` en el documento y resuelve `system` con `prefers-color-scheme`, sin persistir nada.
`ThemeToggle` es un botón de icono que solicita el tema contrario con etiquetas accesibles
traducidas por el consumidor.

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
