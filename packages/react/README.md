# @neoui/react

Componentes React accesibles de NeoUI. Sin lógica de negocio, sin router, sin fetching y sin textos de producto.

## Uso

```tsx
import '@neoui/tokens/tokens.css';
import '@neoui/react/styles.css';
import { AppShell, Button, Sidebar, SidebarGroup, SidebarItem } from '@neoui/react';
```

Toda copia visible se pasa por props. El estado relevante es controlado por la aplicación.

## Componentes

- Layout: `AppShell`, `Sidebar`, `SidebarGroup`, `SidebarItem`, `Header`, `Brand`, `PageHeader`, `Card`, `Stack`, `Grid`, `AuthLayout`, `AuthHeader`.
- Formularios: `Button`, `IconButton`, `SignInButton`, `TextField`, `TextAreaField`, `SelectField`, `Checkbox`, `RadioGroup`, `Switch`, `SearchField`, `PasswordField`, `Fieldset`, `FormActions`.
- Datos: `Table`, `DataTable`, `Pagination`, `Badge`, `Tag`, `Avatar`, `DescriptionList`, `EmptyState`.
- Feedback: `Alert`, `ToastProvider`, `useToast`, `Dialog`, `ConfirmDialog`, `Drawer`, `Tooltip`, `Spinner`, `Skeleton`, `LoadingState`, `Progress`.
- Navegación: `Breadcrumb`, `Tabs`, `Menu`, `MenuItem`, `AccountMenu`.
- Cuenta: `ProfileSummary` con detalles, permisos y aviso opcional.
- Utilidad: `VisuallyHidden`, `SkipLink`, `ThemeProvider`, `useTheme`, `ThemeToggle`.

`Menu` acepta `triggerLabel` cuando el disparador no tiene texto visible (por ejemplo, un avatar) y cierra el panel al activar un elemento. `AccountMenu` compone avatar, nombre, correo y acciones de sesión; todo el texto llega por props. `SignInButton` expone un botón primario para iniciar sesión en un proveedor delegado; la etiqueta traducida y la acción (`onSignIn`) las decide la aplicación. `ThemeProvider` aplica el tema controlado por la aplicación y resuelve `system`, sin persistencia; `ThemeToggle` pide el tema contrario con etiquetas recibidas por props. `AuthLayout` admite `corner` para un control auxiliar en la esquina de la tarjeta.

## Accesibilidad

- Etiquetas y descripciones asociadas con `aria-*`.
- Foco visible y gestión de foco en overlays.
- Teclado completo en navegación, tabs y menús.
- Regiones `aria-live` para notificaciones.
- Contraste AA en ambos temas.

## Reglas

- No añadir fetch, rutas, autenticación ni estado de negocio.
- No duplicar primitivas en aplicaciones consumidoras.
- Un componente nuevo requiere una necesidad real, tests y documentación.
