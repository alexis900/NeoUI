# Changelog

## [Unreleased]

## [0.2.7] - 2026-12-18

### Fixed

- `ThemeProvider` deriva el tema resuelto del estado controlado por la aplicación en el mismo render, de modo que el icono y la etiqueta de `ThemeToggle` cambian sin un frame desfasado.

## [0.2.6] - 2026-12-18

### Added

- `ThemeProvider`, `useTheme` y `ThemeToggle`: tema claro/oscuro/sistema controlado por la aplicación, aplicación a `data-theme` y botón de icono con etiquetas accesibles recibidas por props.
- `AuthLayout` admite `corner` para colocar un control auxiliar en la esquina superior derecha de la tarjeta.

## [0.2.5] - 2026-12-18

### Added

- `AuthLayout` y `AuthHeader`: superficie centrada y cabecera para pantallas de acceso delegado, composables con `Brand`, `Stack` y `SignInButton`; `AuthLayout` admite `footer` y `as="div"` para incrustarse en el catálogo.

## [0.2.4] - 2026-12-17

### Added

- `SignInButton` reutilizable para iniciar sesión con un proveedor delegado; recibe la etiqueta traducida y la acción del consumidor.

## [0.2.3] - 2026-12-02

### Added

- Set completo de iconos decorativos: `SunIcon`, `MoonIcon`, `SettingsIcon`,
  `UsersIcon`, `MoreIcon`, `EditIcon`, `ShieldIcon` y `LayersIcon`.

## [0.2.2] - 2026-12-02

### Added

- `SunIcon` y `MoonIcon` decorativos para alternar tema claro y oscuro.

## [0.2.1] - 2026-12-02

### Added

- `ReleaseNotes`: bloque compartido de solo lectura para las novedades de una versión, con título y markdown.

## [0.2.0] - 2026-11-30

### Added

- `Brand`: lockup de producto (marca, nombre y tagline) para cabeceras.
- `AccountMenu`: disparador de cuenta con avatar, nombre, correo, configuración, proveedor y cierre de sesión; avatar solo en pantallas estrechas.
- `ProfileSummary`: detalles, permisos y aviso de solo lectura para páginas de cuenta.
- `@neoui/tokens/theme-export`: lectura de `tokens.css` y exportación de tema a CSS o JSON, con CLI `export-theme`.
- Reescritura desde cero de NeoUI 0.1.0.
- `@neoui/tokens` con capas primitiva, semántica y de control, tema claro/oscuro y densidad.
- Layout: `AppShell`, `Sidebar`, `Header`, `PageHeader`, `Card`, `Stack`, `Grid`, `SkipLink`.
- Formularios accesibles y controlados.
- `Table`/`DataTable`, paginación, badges y descripción.
- `Dialog`, `ConfirmDialog`, `Drawer`, `Tooltip`, `ToastProvider`, estados de carga y progreso.
- `Breadcrumb`, `Tabs`, `Menu` y `MenuItem`.
- Catálogo ejecutable en `catalog/` y build estático en `dist-catalog/`.
- Tests de contrato de tokens, semántica y accesibilidad estática.
- Verificación automática de contraste AA sobre los tokens en ambos temas.
- Prueba de axe sobre el catálogo completo: sin violaciones críticas ni serias.

### Fixed

- Los elementos de `Menu` cierran el panel al activarse.
- Los toasts pausan su temporizador al enfocar o pasar el ratón y lo reanudan con el tiempo restante.
- `Menu` exige nombre accesible cuando el disparador es solo un icono o avatar.

### Removed

- Paquete `@neoui/core` anterior, sustituido por `@neoui/tokens`.

## [0.1.7] - 2026-11-28

### Changed

- Licencia del repositorio fijada como Apache-2.0.
- Versiones de los paquetes sincronizadas en 0.1.7.
