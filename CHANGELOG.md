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

### Removed

- Paquete `@neoui/core` anterior, sustituido por `@neoui/tokens`.
