# @neoui/react

Typed React controls for Neo applications. Import `@neoui/react/styles.css` explicitly. Applications provide all translated labels and product behavior.

## Application shell

`AppShell` frames a product screen without owning its navigation model:

```tsx
<AppShell
  busy={loading}
  contentId="main-content"
  skipLink={<SkipLink href="#main-content">{t('nav.skip')}</SkipLink>}
  header={<TopBar eyebrow="INVENTORY" title={t('app.title')} actions={toolbar} />}
  sidebar={<SidebarNav label={t('nav.label')} items={navItems} />}
  navigation={<BottomNav label={t('nav.label')} items={navItems} />}
  status={feedback}
>
  {screen}
</AppShell>
```

- `header`, `status`, `sidebar`, `navigation` and `children` are slots. NeoUI renders them but never decides routes, permissions or data.
- `contentId` gives the content `<main>` an id and `tabIndex={-1}`, so `SkipLink` can move keyboard focus past repeated navigation.
- `TopBar` renders an eyebrow, a heading and an actions slot.
- At `min-width: 768px` the shell lays out the sidebar beside the content and hides `BottomNav`; below that, `BottomNav` stays fixed to the bottom edge with safe-area padding.

### Navigation items

`SidebarNav` and `BottomNav` share the `NavItem` contract:

```ts
type NavItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  href?: string;     // renders a link; otherwise a button
  active?: boolean;  // renders aria-current="page"
  disabled?: boolean;
  hidden?: boolean;  // not rendered
  onSelect?: () => void;
};
```

The application builds `items` from its own router and role data. `hidden` and `disabled` are presentation helpers only: **NeoUI never authorises anything**. Keep the server-side permission check in the application and API.

## Errors

`ErrorPage` is the full-screen recovery layout. `ErrorBoundary` catches render errors and delegates the fallback, so copy and retry behaviour stay in the application:

```tsx
<ErrorBoundary fallback={({ error, reset }) => (
  <ErrorPage
    title={t('error.page.title')}
    description={t('error.page.description')}
    retryLabel={t('auth.retry')}
    onRetry={reset}
  >
    {import.meta.env.DEV && <code>{error.message}</code>}
  </ErrorPage>
)}>
  <App />
</ErrorBoundary>
```

## Boundaries

NeoUI owns generic visual tokens, controls and accessibility behavior. It does not own API clients, authorization decisions, persistence, routing or translated dictionaries. Components receive every user-facing string as a prop.
