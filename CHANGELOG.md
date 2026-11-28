# Changelog

## [Unreleased]

### Added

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

- Los toasts pausan su temporizador al enfocar o pasar el ratón y lo reanudan con el tiempo restante.
- `Menu` exige nombre accesible cuando el disparador es solo un icono o avatar.

### Removed

- Paquete `@neoui/core` anterior, sustituido por `@neoui/tokens`.

## [0.1.7] - 2026-11-28

### Changed

- Licencia del repositorio fijada como Apache-2.0.
- Versiones de los paquetes sincronizadas en 0.1.7.
