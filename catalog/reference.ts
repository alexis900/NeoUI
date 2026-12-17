/**
 * Living reference for every exported component.
 *
 * The catalog renders this alongside the interactive examples so props,
 * keyboard behavior and states are documented in one place.
 */

export type ComponentReference = {
  name: string;
  summary: string;
  props: string;
  keyboard: string;
  states: string;
};

export type ReferenceGroup = {
  title: string;
  entries: ComponentReference[];
};

export const reference: ReferenceGroup[] = [
  {
    title: 'Layout',
    entries: [
      {
        name: 'AppShell',
        summary: 'Marco de aplicación con cabecera, navegación lateral, contenido y estado.',
        props: 'header, sidebar, status, children, openNavigationLabel, closeNavigationLabel',
        keyboard: 'El botón de navegación responde a Tab, Enter y Espacio; Escape cierra el drawer.',
        states: 'Escritorio con sidebar fija; móvil con drawer y scrim; navegación abierta o cerrada.',
      },
      {
        name: 'Sidebar',
        summary: 'Navegación lateral agrupada con pie opcional.',
        props: 'label (nombre accesible), footer, children',
        keyboard: 'Tab recorre los enlaces; el foco visible se dibuja con :focus-visible.',
        states: 'Normal, elemento activo, elemento deshabilitado y drawer abierto en móvil.',
      },
      {
        name: 'SidebarGroup',
        summary: 'Agrupa elementos bajo una etiqueta.',
        props: 'label, children',
        keyboard: 'Ninguno propio: los elementos internos conservan su navegación.',
        states: 'Uno o varios grupos; la etiqueta no es enfocable.',
      },
      {
        name: 'SidebarItem',
        summary: 'Enlace de navegación con icono y contador opcionales.',
        props: 'href, active, disabled, icon, badge',
        keyboard: 'Enter abre el enlace; los deshabilitados salen del orden de tabulación.',
        states: 'Normal, hover, foco, activo (aria-current="page") y deshabilitado.',
      },
      {
        name: 'Header',
        summary: 'Cabecera con breadcrumb, búsqueda, organización, acciones y usuario.',
        props: 'breadcrumb, search, organization, actions, user',
        keyboard: 'Hereda la navegación de los controles que recibe.',
        states: 'Con o sin cada slot; los slots vacíos no reservan espacio.',
      },
      {
        name: 'Brand',
        summary: 'Lockup de producto para la cabecera: marca, nombre y tagline opcional.',
        props: 'name, tagline, mark, className',
        keyboard: 'Ninguno propio.',
        states: 'Con inicial por defecto o marca propia; tagline oculta en pantallas estrechas.',
      },
      {
        name: 'PageHeader',
        summary: 'Título de página con descripción, breadcrumb y acciones.',
        props: 'title, description, breadcrumb, actions',
        keyboard: 'Ninguno propio; los botones de acción conservan el suyo.',
        states: 'Título solo o con descripción y acciones.',
      },
      {
        name: 'Card',
        summary: 'Superficie elevada para agrupar contenido.',
        props: 'children y atributos HTML del contenedor',
        keyboard: 'Ninguno propio.',
        states: 'Estático.',
      },
      {
        name: 'Stack',
        summary: 'Apila elementos en fila o columna con separación del sistema.',
        props: 'gap, direction, children',
        keyboard: 'Ninguno propio.',
        states: 'Dirección row o column y escalas de gap 1–12.',
      },
      {
        name: 'Grid',
        summary: 'Rejilla responsive de columnas iguales.',
        props: 'columns, gap, children',
        keyboard: 'Ninguno propio.',
        states: 'Distintos números de columnas y gaps; colapsa en viewport pequeño.',
      },
      {
        name: 'SkipLink',
        summary: 'Primer elemento enfocable; salta al contenido principal.',
        props: 'href (por defecto #neo-main), children',
        keyboard: 'Al recibir foco aparece; Enter mueve el foco al destino.',
        states: 'Oculto hasta el foco.',
      },
    ],
  },
  {
    title: 'Formularios',
    entries: [
      {
        name: 'Button',
        summary: 'Acción principal, secundaria o destructiva.',
        props: 'variant, size, loading, loadingLabel, disabled, type',
        keyboard: 'Enter y Espacio activan el botón nativo.',
        states: 'Normal, hover, foco, disabled y loading (aria-busy, deshabilitado).',
      },
      {
        name: 'IconButton',
        summary: 'Botón solo con icono y nombre accesible obligatorio.',
        props: 'label (obligatorio), variant, size, disabled',
        keyboard: 'Enter y Espacio.',
        states: 'Normal, hover, foco, disabled y pressed (aria-pressed) cuando aplica.',
      },
      {
        name: 'SignInButton',
        summary: 'Botón reutilizable para iniciar sesión mediante un proveedor delegado.',
        props: 'label (obligatorio), onSignIn (obligatorio), variant, size, loading, loadingLabel, leadingIcon, disabled',
        keyboard: 'Enter y Espacio activan el botón nativo.',
        states: 'Normal, hover, foco, disabled y loading (aria-busy, deshabilitado).',
      },
      {
        name: 'TextField',
        summary: 'Campo de texto de una línea con label, hint y error.',
        props: 'label, hint, error, required, name, id, ...input',
        keyboard: 'Comportamiento nativo del input.',
        states: 'Normal, foco, error (aria-invalid), required y disabled.',
      },
      {
        name: 'TextAreaField',
        summary: 'Área de texto multilínea con la misma semántica de campo.',
        props: 'label, hint, error, required, rows, ...textarea',
        keyboard: 'Nativo; el tamaño lo controla rows.',
        states: 'Normal, foco, error, required y disabled.',
      },
      {
        name: 'SelectField',
        summary: 'Select nativo con label, hint y error.',
        props: 'label, hint, error, required, children (options)',
        keyboard: 'Nativo: flechas, Inicio/Fin y letras.',
        states: 'Normal, foco, error, required y disabled.',
      },
      {
        name: 'Checkbox',
        summary: 'Casilla con label y estados controlados o no controlados.',
        props: 'label, checked, defaultChecked, onChange, required, disabled',
        keyboard: 'Espacio alterna; Tab enfoca.',
        states: 'Marcada, desmarcada, indeterminada, required y disabled.',
      },
      {
        name: 'RadioGroup',
        summary: 'Grupo de radios con leyenda, hint y error.',
        props: 'legend, name, options, value, onChange, hint, error, required',
        keyboard: 'Flechas cambian la selección; Tab entra y sale del grupo.',
        states: 'Seleccionado, no seleccionado, foco, error y disabled.',
      },
      {
        name: 'Switch',
        summary: 'Interruptor con estado expuesto como role="switch".',
        props: 'label, checked, onCheckedChange, hint, disabled',
        keyboard: 'Espacio y Enter alternan.',
        states: 'Encendido, apagado, foco, disabled y con hint.',
      },
      {
        name: 'SearchField',
        summary: 'Campo de búsqueda con tipo search y etiqueta accesible.',
        props: 'label, hint, error, ...input de búsqueda',
        keyboard: 'Nativo; Escape limpia en navegadores que lo soportan.',
        states: 'Normal, foco, con valor, error y disabled.',
      },
      {
        name: 'PasswordField',
        summary: 'Campo de contraseña con control para mostrar u ocultar.',
        props: 'label, showLabel, hideLabel, ...input',
        keyboard: 'El botón de visibilidad responde a Enter y Espacio.',
        states: 'Oculto o visible (aria-pressed), foco, error y disabled.',
      },
      {
        name: 'Fieldset',
        summary: 'Agrupa controles con leyenda, hint y error.',
        props: 'legend, hint, error, children',
        keyboard: 'Ninguno propio.',
        states: 'Normal, con hint, con error y disabled en los controles internos.',
      },
      {
        name: 'FormActions',
        summary: 'Fila de acciones alineada al final del formulario.',
        props: 'children, className',
        keyboard: 'Hereda la de los botones.',
        states: 'Estático.',
      },
    ],
  },
  {
    title: 'Datos',
    entries: [
      {
        name: 'Table',
        summary: 'Tabla semántica con orden y selección controlados.',
        props: 'rows, columns, getRowId, caption, sort, onSortChange, selectable, selectedIds, onSelectionChange, loading, empty, loadingLabel, selectAllLabel',
        keyboard: 'Tab recorre cabeceras ordenables y checkboxes; Enter activa el orden.',
        states: 'Carga, vacía, con filas, ordenada, seleccionada y sin selección.',
      },
      {
        name: 'DataTable',
        summary: 'Tabla con toolbar, estados de error y contenedor de scroll.',
        props: 'Table + toolbar, error',
        keyboard: 'La de Table más los controles de la toolbar.',
        states: 'Carga, error (role="alert"), vacía y con datos.',
      },
      {
        name: 'Pagination',
        summary: 'Navegación de páginas controlada.',
        props: 'page, pageCount, onPageChange, previousLabel, nextLabel, pageLabel',
        keyboard: 'Tab y Enter sobre botones nativos.',
        states: 'Primera página, intermedia, última y página única (botones deshabilitados).',
      },
      {
        name: 'Badge',
        summary: 'Etiqueta corta de estado con tono semántico.',
        props: 'tone, children',
        keyboard: 'Ninguno: no interactivo.',
        states: 'Neutral, accent, success, warning, danger e info.',
      },
      {
        name: 'Tag',
        summary: 'Etiqueta compacta para clasificar contenido.',
        props: 'children, className',
        keyboard: 'Ninguno: no interactivo.',
        states: 'Estático.',
      },
      {
        name: 'Avatar',
        summary: 'Iniciales o imagen con nombre alternativo.',
        props: 'name, src, size',
        keyboard: 'Ninguno.',
        states: 'Iniciales o imagen; tamaños sm, md y lg.',
      },
      {
        name: 'DescriptionList',
        summary: 'Pares término/descripción para metadatos.',
        props: 'items, className',
        keyboard: 'Ninguno.',
        states: 'Estático.',
      },
      {
        name: 'EmptyState',
        summary: 'Estado vacío con título, descripción y acción.',
        props: 'title, description, action',
        keyboard: 'La acción conserva su navegación.',
        states: 'Con o sin acción.',
      },
    ],
  },
  {
    title: 'Feedback',
    entries: [
      {
        name: 'Alert',
        summary: 'Mensaje persistente con tono y título opcional.',
        props: 'tone, title, children',
        keyboard: 'Ninguno propio.',
        states: 'Info, success, warning y error.',
      },
      {
        name: 'ToastProvider',
        summary: 'Región viva que aloja y limita las notificaciones.',
        props: 'max, regionLabel, closeLabel, children',
        keyboard: 'Tab alcanza el botón de cierre de cada toast.',
        states: 'Con toasts o vacío; máximo configurable.',
      },
      {
        name: 'useToast',
        summary: 'Hook para emitir y descartar toasts.',
        props: 'Devuelve notify e dismiss.',
        keyboard: 'No aplica.',
        states: 'Debe usarse dentro de ToastProvider; fuera lanza un error explícito.',
      },
      {
        name: 'Dialog',
        summary: 'Diálogo modal sobre <dialog> nativo.',
        props: 'open, title, closeLabel, onClose, footer, size',
        keyboard: 'Escape cierra; Tab queda atrapado por el diálogo nativo.',
        states: 'Abierto o cerrado; tamaños sm, md y lg.',
      },
      {
        name: 'ConfirmDialog',
        summary: 'Confirmación con tono de peligro y estado pendiente.',
        props: 'open, title, confirmLabel, cancelLabel, onConfirm, onClose, pending, pendingLabel, tone',
        keyboard: 'Igual que Dialog.',
        states: 'Normal, peligro y pendiente (acciones deshabilitadas).',
      },
      {
        name: 'Drawer',
        summary: 'Panel lateral modal para navegación o edición.',
        props: 'open, title, closeLabel, onClose, side, footer',
        keyboard: 'Foco atrapado; Escape cierra y devuelve el foco al disparador.',
        states: 'Abierto o cerrado; lado izquierdo o derecho.',
      },
      {
        name: 'Tooltip',
        summary: 'Ayuda breve asociada a contenido enfocable.',
        props: 'label, children',
        keyboard: 'Aparece al enfocar; complementa, nunca sustituye, la información visible.',
        states: 'Visible en hover o foco; oculto en reposo.',
      },
      {
        name: 'Spinner',
        summary: 'Indicador de progreso indeterminado con nombre accesible.',
        props: 'label',
        keyboard: 'Ninguno.',
        states: 'Animado o estático con prefers-reduced-motion.',
      },
      {
        name: 'Skeleton',
        summary: 'Marcador de carga decorativo.',
        props: 'atributos HTML del contenedor',
        keyboard: 'Ninguno; oculto a tecnologías de asistencia.',
        states: 'Estático.',
      },
      {
        name: 'LoadingState',
        summary: 'Estado de carga con spinner y filas esqueleto.',
        props: 'label, rows',
        keyboard: 'Ninguno.',
        states: 'Con distinto número de filas.',
      },
      {
        name: 'Progress',
        summary: 'Barra de progreso determinada.',
        props: 'value, max, label',
        keyboard: 'Ninguno.',
        states: '0 %, intermedio y 100 %; el valor se acota a [0, max].',
      },
    ],
  },
  {
    title: 'Navegación',
    entries: [
      {
        name: 'Breadcrumb',
        summary: 'Ruta jerárquica con el elemento actual marcado.',
        props: 'label, items',
        keyboard: 'Tab recorre los enlaces; el último elemento no es enlace.',
        states: 'Con o sin enlaces intermedios.',
      },
      {
        name: 'Tabs',
        summary: 'Pestañas controladas con paneles asociados.',
        props: 'label, items, activeId, onChange',
        keyboard: 'Flechas mueven el foco entre pestañas; Enter o Espacio seleccionan.',
        states: 'Pestaña activa, inactiva y panel oculto.',
      },
      {
        name: 'Menu',
        summary: 'Menú desplegable con disparador.',
        props: 'label, triggerLabel, align, defaultOpen, children',
        keyboard: 'Enter o Espacio abren; Escape cierra; Tab sale del menú.',
        states: 'Cerrado, abierto por defecto, alineado al inicio o al final.',
      },
      {
        name: 'MenuItem',
        summary: 'Acción dentro de un menú.',
        props: 'children, onSelect, danger, disabled',
        keyboard: 'Enter y Espacio activan y cierran el menú.',
        states: 'Normal, peligro, disabled y foco.',
      },
      {
        name: 'AccountMenu',
        summary: 'Disparador de cuenta con avatar, nombre, correo y acciones de sesión.',
        props: 'name, email, avatarSrc, triggerLabel, accountLabel, onAccount, providerLabel, onProvider, providerDisabled, signOutLabel, onSignOut, children',
        keyboard: 'Enter o Espacio abren; Enter activa una acción y cierra; Escape cierra.',
        states: 'Avatar solo en pantallas estrechas; nombre y correo visibles en escritorio.',
      },
      {
        name: 'ReleaseNotes',
        summary: 'Bloque de solo lectura para las novedades de una versión.',
        props: 'title, markdown, className',
        keyboard: 'Ninguno propio; no contiene controles.',
        states: 'Con markdown corto o largo y en ambos temas.',
      },
      {
        name: 'ProfileSummary',
        summary: 'Resumen de solo lectura con detalles, permisos y aviso opcional.',
        props: 'details, permissionsLabel, permissions, permissionsEmptyLabel, notice',
        keyboard: 'Ninguno propio; no contiene controles.',
        states: 'Con permisos, sin permisos y con o sin aviso.',
      },
    ],
  },
  {
    title: 'Utilidad',
    entries: [
      {
        name: 'VisuallyHidden',
        summary: 'Contenido disponible para tecnologías de asistencia pero invisible.',
        props: 'children',
        keyboard: 'Ninguno.',
        states: 'Estático.',
      },
    ],
  },
];
