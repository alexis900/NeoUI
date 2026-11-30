import { useId, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { IconButton } from './Button.js';
import { classes, useFocusTrap } from './utils.js';

export type AppShellProps = {
  header: ReactNode;
  sidebar?: ReactNode;
  status?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Accessible label for the navigation toggle. Required for the mobile drawer. */
  openNavigationLabel?: string;
  closeNavigationLabel?: string;
};

export function AppShell({
  header,
  sidebar,
  status,
  children,
  className,
  openNavigationLabel,
  closeNavigationLabel,
}: AppShellProps) {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  useFocusTrap(navigationOpen, sidebarRef, () => setNavigationOpen(false));

  const canToggle = Boolean(sidebar && openNavigationLabel && closeNavigationLabel);

  return (
    <div className={classes('neo-app-shell', navigationOpen && 'neo-app-shell--nav-open', className)}>
      <div className="neo-app-shell__header">
        {canToggle ? (
          <IconButton
            label={navigationOpen ? (closeNavigationLabel as string) : (openNavigationLabel as string)}
            className="neo-app-shell__nav-toggle"
            variant="tertiary"
            aria-expanded={navigationOpen}
            aria-controls="neo-sidebar"
            onClick={() => setNavigationOpen((value) => !value)}
          >
            <MenuGlyph open={navigationOpen} />
          </IconButton>
        ) : null}
        {header}
      </div>
      <div className="neo-app-shell__body">
        {sidebar ? (
          <div
            id="neo-sidebar"
            ref={sidebarRef}
            className="neo-app-shell__sidebar"
            data-open={navigationOpen || undefined}
          >
            {sidebar}
          </div>
        ) : null}
        {navigationOpen ? (
          <button
            type="button"
            className="neo-app-shell__scrim"
            aria-label={closeNavigationLabel}
            tabIndex={-1}
            onClick={() => setNavigationOpen(false)}
          />
        ) : null}
        <main id="neo-main" className="neo-app-shell__content" tabIndex={-1}>
          {children}
        </main>
      </div>
      {status ? <div className="neo-app-shell__status">{status}</div> : null}
    </div>
  );
}

function MenuGlyph({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      {open ? (
        <path d="M4 4l10 10M14 4L4 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      ) : (
        <path d="M3 5h12M3 9h12M3 13h12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      )}
    </svg>
  );
}

export type SidebarProps = {
  children: ReactNode;
  label: string;
  footer?: ReactNode;
  className?: string;
};

export function Sidebar({ children, label, footer, className }: SidebarProps) {
  return (
    <nav className={classes('neo-sidebar', className)} aria-label={label}>
      <div className="neo-sidebar__scroll">{children}</div>
      {footer ? <div className="neo-sidebar__footer">{footer}</div> : null}
    </nav>
  );
}

export function SidebarGroup({
  label,
  children,
  className,
  collapsible = false,
  defaultOpen = true,
}: {
  label: ReactNode;
  children: ReactNode;
  className?: string;
  collapsible?: boolean;
  defaultOpen?: boolean;
}) {
  const generated = useId();
  const labelId = `neo-sidebar-group-${generated}`;
  const listId = `neo-sidebar-list-${generated}`;
  const [open, setOpen] = useState(defaultOpen);

  if (!collapsible) {
    return (
      <div className={classes('neo-sidebar__group', className)}>
        <div className="neo-sidebar__group-label" id={labelId}>
          {label}
        </div>
        <ul className="neo-sidebar__list" aria-labelledby={labelId}>
          {children}
        </ul>
      </div>
    );
  }

  return (
    <div className={classes('neo-sidebar__group', className)}>
      <button
        type="button"
        className="neo-sidebar__group-toggle"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
      >
        <span id={labelId}>{label}</span>
        <span className="neo-sidebar__chevron" aria-hidden="true">
          ▾
        </span>
      </button>
      {open ? (
        <ul className="neo-sidebar__list" id={listId} aria-labelledby={labelId}>
          {children}
        </ul>
      ) : null}
    </div>
  );
}

export type SidebarItemProps = {
  children: ReactNode;
  active?: boolean;
  icon?: ReactNode;
  badge?: ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
};

export function SidebarItem({ children, active, icon, badge, href, onClick, disabled, className }: SidebarItemProps) {
  const content = (
    <>
      {icon ? <span className="neo-sidebar__icon" aria-hidden="true">{icon}</span> : null}
      <span className="neo-sidebar__text">{children}</span>
      {badge ? <span className="neo-sidebar__badge">{badge}</span> : null}
    </>
  );
  return (
    <li>
      {href ? (
        <a
          href={href}
          className={classes('neo-sidebar__item', active && 'neo-sidebar__item--active', disabled && 'neo-sidebar__item--disabled', className)}
          aria-current={active ? 'page' : undefined}
          aria-disabled={disabled || undefined}
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          className={classes('neo-sidebar__item', active && 'neo-sidebar__item--active', className)}
          aria-current={active ? 'page' : undefined}
          disabled={disabled}
          onClick={onClick}
        >
          {content}
        </button>
      )}
    </li>
  );
}

export type HeaderProps = {
  breadcrumb?: ReactNode;
  organization?: ReactNode;
  search?: ReactNode;
  actions?: ReactNode;
  user?: ReactNode;
  children?: ReactNode;
  className?: string;
};

export type BrandProps = {
  /** Product name. */
  name: string;
  /** Optional one-line descriptor. */
  tagline?: string;
  /** Mark content; defaults to the first letter of `name`. */
  mark?: ReactNode;
  className?: string;
};

/** Product lockup used in a `Header`: mark, name and optional tagline. */
export function Brand({ name, tagline, mark, className }: BrandProps) {
  const initial = name.trim().charAt(0).toUpperCase() || '?';
  return (
    <div className={classes('neo-brand', className)}>
      <span className="neo-brand__mark" aria-hidden="true">
        {mark ?? initial}
      </span>
      <span className="neo-brand__text">
        <span className="neo-brand__name">{name}</span>
        {tagline ? <span className="neo-brand__tagline">{tagline}</span> : null}
      </span>
    </div>
  );
}

export function Header({ breadcrumb, organization, search, actions, user, children, className }: HeaderProps) {
  return (
    <header className={classes('neo-header', className)}>
      {breadcrumb ? <div className="neo-header__breadcrumb">{breadcrumb}</div> : null}
      {children}
      <div className="neo-header__spacer" />
      {search ? <div className="neo-header__search">{search}</div> : null}
      {organization ? <div className="neo-header__organization">{organization}</div> : null}
      {actions ? <div className="neo-header__actions">{actions}</div> : null}
      {user ? <div className="neo-header__user">{user}</div> : null}
    </header>
  );
}

export function PageHeader({
  title,
  description,
  breadcrumb,
  actions,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  breadcrumb?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <div className={classes('neo-page-header', className)}>
      <div className="neo-page-header__text">
        {breadcrumb ? <div className="neo-page-header__breadcrumb">{breadcrumb}</div> : null}
        <h1 className="neo-page-header__title">{title}</h1>
        {description ? <p className="neo-page-header__description">{description}</p> : null}
      </div>
      {actions ? <div className="neo-page-header__actions">{actions}</div> : null}
    </div>
  );
}

export function Card({ className, children, ...props }: HTMLAttributes<HTMLElement> & { children?: ReactNode }) {
  return (
    <section {...props} className={classes('neo-card', className)}>
      {children}
    </section>
  );
}

export function Disclosure({
  title,
  description,
  children,
  className,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
}: {
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Controlled open state. Omit for uncontrolled use. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const generated = useId();
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = controlledOpen ?? internalOpen;
  const triggerId = `neo-disclosure-trigger-${generated}`;
  const contentId = `neo-disclosure-content-${generated}`;

  function toggle() {
    const next = !open;
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }

  return (
    <section className={classes('neo-disclosure', className)} data-open={open ? '' : undefined}>
      <h2 className="neo-disclosure__heading">
        <button
          type="button"
          id={triggerId}
          className="neo-disclosure__trigger"
          aria-expanded={open}
          aria-controls={contentId}
          onClick={toggle}
        >
          <span className="neo-disclosure__text">
            <span className="neo-disclosure__title">{title}</span>
            {description ? (
              <span className="neo-disclosure__description">{description}</span>
            ) : null}
          </span>
          <span className="neo-disclosure__chevron" aria-hidden="true">
            ▾
          </span>
        </button>
      </h2>
      {open ? (
        <div
          className="neo-disclosure__content"
          id={contentId}
          role="region"
          aria-labelledby={triggerId}
        >
          {children}
        </div>
      ) : null}
    </section>
  );
}

export function Stack({
  children,
  gap = 4,
  direction = 'column',
  className,
}: {
  children: ReactNode;
  gap?: 1 | 2 | 3 | 4 | 6 | 8 | 12;
  direction?: 'row' | 'column';
  className?: string;
}) {
  return (
    <div className={classes('neo-stack', `neo-stack--${direction}`, `neo-stack--gap-${gap}`, className)}>
      {children}
    </div>
  );
}

export function Grid({
  children,
  columns = 2,
  gap = 4,
  className,
}: {
  children: ReactNode;
  columns?: number;
  gap?: 1 | 2 | 3 | 4 | 6 | 8;
  className?: string;
}) {
  return (
    <div
      className={classes('neo-grid', `neo-grid--gap-${gap}`, className)}
      style={{ gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))` }}
    >
      {children}
    </div>
  );
}
