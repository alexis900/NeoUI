import { Component, forwardRef, useEffect, useId, useRef, type ButtonHTMLAttributes, type HTMLAttributes, type InputHTMLAttributes, type MouseEvent, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  loadingLabel?: string;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = 'primary', size = 'md', loading = false, loadingLabel, disabled, children, ...props }, ref,
) {
  return <button {...props} ref={ref} className={classes('neo-button', `neo-button--${variant}`, `neo-button--${size}`, className)} disabled={disabled || loading} aria-busy={loading || undefined}>
    {loading && <span className="neo-button__spinner" aria-hidden="true" />}{loading ? (loadingLabel ?? children) : children}
  </button>;
});

type DescribedFieldProps = { label: string; hint?: string; error?: string; required?: boolean; id?: string; className?: string };
type FieldControlProps<T> = DescribedFieldProps & Omit<T, 'id' | 'required' | 'aria-describedby' | 'aria-invalid'>;

function useFieldIds(id?: string, hint?: string, error?: string) {
  const generated = useId();
  const controlId = id ?? `neo-field-${generated}`;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  return { controlId, hintId, errorId, describedBy: [hintId, errorId].filter(Boolean).join(' ') || undefined };
}

function FieldFrame({ label, hint, error, required, className, controlId, hintId, errorId, children }: DescribedFieldProps & { controlId: string; hintId?: string; errorId?: string; children: ReactNode }) {
  return <div className={classes('neo-field', className)}>
    <label className="neo-field__label" htmlFor={controlId}>{label}{required && <span aria-hidden="true"> *</span>}</label>
    {children}
    {hint && <div className="neo-field__hint" id={hintId}>{hint}</div>}
    {error && <div className="neo-field__error" id={errorId}>{error}</div>}
  </div>;
}

export const TextField = forwardRef<HTMLInputElement, FieldControlProps<InputHTMLAttributes<HTMLInputElement>>>(function TextField(
  { label, hint, error, required, id, className, ...props }, ref,
) {
  const ids = useFieldIds(id, hint, error);
  return <FieldFrame {...{ label, hint, error, required, className }} {...ids}>
    <input {...props} ref={ref} id={ids.controlId} className={classes('neo-control', error && 'neo-control--invalid')} required={required} aria-required={required || undefined} aria-invalid={Boolean(error)} aria-describedby={ids.describedBy} />
  </FieldFrame>;
});

export const TextAreaField = forwardRef<HTMLTextAreaElement, FieldControlProps<TextareaHTMLAttributes<HTMLTextAreaElement>>>(function TextAreaField(
  { label, hint, error, required, id, className, ...props }, ref,
) {
  const ids = useFieldIds(id, hint, error);
  return <FieldFrame {...{ label, hint, error, required, className }} {...ids}>
    <textarea {...props} ref={ref} id={ids.controlId} className={classes('neo-control', error && 'neo-control--invalid')} required={required} aria-required={required || undefined} aria-invalid={Boolean(error)} aria-describedby={ids.describedBy} />
  </FieldFrame>;
});

export const SelectField = forwardRef<HTMLSelectElement, FieldControlProps<SelectHTMLAttributes<HTMLSelectElement>>>(function SelectField(
  { label, hint, error, required, id, className, children, ...props }, ref,
) {
  const ids = useFieldIds(id, hint, error);
  return <FieldFrame {...{ label, hint, error, required, className }} {...ids}>
    <select {...props} ref={ref} id={ids.controlId} className={classes('neo-control', error && 'neo-control--invalid')} required={required} aria-required={required || undefined} aria-invalid={Boolean(error)} aria-describedby={ids.describedBy}>{children}</select>
  </FieldFrame>;
});

export const Checkbox = forwardRef<HTMLInputElement, Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: string; hint?: string }>(function Checkbox(
  { label, hint, id, className, ...props }, ref,
) {
  const generated = useId();
  const controlId = id ?? `neo-checkbox-${generated}`;
  const hintId = hint ? `${controlId}-hint` : undefined;
  return <div className={classes('neo-checkbox', className)}>
    <input {...props} ref={ref} type="checkbox" id={controlId} aria-describedby={hintId} />
    <div><label htmlFor={controlId}>{label}</label>{hint && <div className="neo-field__hint" id={hintId}>{hint}</div>}</div>
  </div>;
});

export function Card({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section {...props} className={classes('neo-card', className)} />;
}

export function Badge({ tone = 'neutral', className, ...props }: HTMLAttributes<HTMLSpanElement> & { tone?: 'neutral' | 'success' | 'warning' | 'danger' }) {
  return <span {...props} className={classes('neo-badge', `neo-badge--${tone}`, className)} />;
}

export function Alert({ tone = 'info', className, ...props }: HTMLAttributes<HTMLDivElement> & { tone?: 'info' | 'success' | 'warning' | 'error' }) {
  return <div {...props} className={classes('neo-alert', `neo-alert--${tone}`, className)} role={props.role ?? (tone === 'error' ? 'alert' : 'status')} />;
}

export function Spinner({ label, className }: { label: string; className?: string }) {
  return <span className={classes('neo-spinner', className)} role="status" aria-label={label}><span aria-hidden="true" /></span>;
}

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span {...props} className={classes('neo-skeleton', className)} aria-hidden="true" />;
}

export function LoadingState({ label, rows = 3, className }: { label: string; rows?: number; className?: string }) {
  return <section className={classes('neo-loading-state', className)} aria-busy="true" aria-label={label}>
    <Spinner label={label} />
    <div className="neo-loading-state__rows" aria-hidden="true">
      {Array.from({ length: Math.max(1, rows) }, (_, index) => <Skeleton key={index} className="neo-loading-state__row" />)}
    </div>
  </section>;
}

export function EmptyState({ title, description, action, className }: { title: string; description: string; action?: ReactNode; className?: string }) {
  return <Card className={classes('neo-empty-state', className)}>
    <h2>{title}</h2><p>{description}</p>{action}
  </Card>;
}

/** A navigation entry rendered by `SidebarNav` and `BottomNav`. */
export type NavItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Renders a link when present; otherwise the item is a button. */
  href?: string;
  active?: boolean;
  disabled?: boolean;
  /** Hidden items are not rendered at all (presentation only, never an authz check). */
  hidden?: boolean;
  onSelect?: () => void;
};

/** Anchor that lets keyboard users jump past repeated navigation. Point it at `AppShell`'s `contentId`. */
export function SkipLink({ href = '#neo-main-content', className, children }: { href?: string; className?: string; children: ReactNode }) {
  return <a href={href} className={classes('neo-skip-link', className)}>{children}</a>;
}

/** Product-owned header composition: brand block plus trailing actions. */
export function TopBar({ eyebrow, title, actions, className, children }: {
  eyebrow?: ReactNode;
  title: ReactNode;
  actions?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return <header className={classes('neo-top-bar', className)}>
    <div className="neo-top-bar__brand">
      {eyebrow && <p className="neo-top-bar__eyebrow">{eyebrow}</p>}
      <h1 className="neo-top-bar__title">{title}</h1>
      {children}
    </div>
    {actions && <div className="neo-top-bar__actions">{actions}</div>}
  </header>;
}

function NavList({ items }: { items: NavItem[] }) {
  return <ul className="neo-nav__list">
    {items.filter((item) => !item.hidden).map((item) => {
      const content = <>
        {item.icon != null && <span className="neo-nav__icon" aria-hidden="true">{item.icon}</span>}
        <span className="neo-nav__label">{item.label}</span>
      </>;
      return <li key={item.id} className="neo-nav__item">
        {item.href
          ? <a
              href={item.href}
              className="neo-nav__link"
              aria-current={item.active ? 'page' : undefined}
              aria-disabled={item.disabled || undefined}
              tabIndex={item.disabled ? -1 : undefined}
              onClick={item.disabled ? (event: MouseEvent<HTMLAnchorElement>) => event.preventDefault() : item.onSelect}
            >{content}</a>
          : <button
              type="button"
              className="neo-nav__link"
              aria-current={item.active ? 'page' : undefined}
              disabled={item.disabled}
              onClick={item.onSelect}
            >{content}</button>}
      </li>;
    })}
  </ul>;
}

/** Desktop navigation. Product code supplies items, labels and what an item does. */
export function SidebarNav({ items, label, className }: { items: NavItem[]; label: string; className?: string }) {
  return <nav className={classes('neo-sidebar-nav', className)} aria-label={label}><NavList items={items} /></nav>;
}

/** One-handed mobile navigation. Items use the same contract as `SidebarNav`. */
export function BottomNav({ items, label, className }: { items: NavItem[]; label: string; className?: string }) {
  return <nav className={classes('neo-bottom-nav', className)} aria-label={label}><NavList items={items} /></nav>;
}

/** Recovery screen for render errors. Copy and retry behaviour belong to the application. */
export function ErrorPage({ title, description, retryLabel, onRetry, className, children }: {
  title: string;
  description: string;
  retryLabel?: string;
  onRetry?: () => void;
  className?: string;
  children?: ReactNode;
}) {
  const titleId = useId();
  return <main className={classes('neo-error-page', className)}>
    <section className="neo-error-page__panel" role="alert" aria-labelledby={titleId}>
      <h1 id={titleId}>{title}</h1>
      <p>{description}</p>
      {onRetry && retryLabel && <Button type="button" onClick={onRetry}>{retryLabel}</Button>}
      {children}
    </section>
  </main>;
}

export type ErrorBoundaryFallback = (state: { error: Error; reset: () => void }) => ReactNode;

/** Catches render errors and hands them to an application-provided fallback. */
export class ErrorBoundary extends Component<{ children: ReactNode; fallback: ErrorBoundaryFallback }, { error: Error | null }> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  private reset = () => this.setState({ error: null });

  render() {
    return this.state.error ? this.props.fallback({ error: this.state.error, reset: this.reset }) : this.props.children;
  }
}

/** Generic application frame. Navigation, copy, routing and application state remain consumer-owned. */
export function AppShell({ header, status, sidebar, navigation, skipLink, contentId, busy = false, className, children }: {
  header: ReactNode;
  status?: ReactNode;
  sidebar?: ReactNode;
  navigation?: ReactNode;
  skipLink?: ReactNode;
  contentId?: string;
  busy?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return <div className={classes('app', 'neo-app-shell', className)} aria-busy={busy || undefined}>
    {skipLink}{header}
    {status && <div className="neo-app-shell__status">{status}</div>}
    <div className="neo-app-shell__body">
      {sidebar}
      <main id={contentId} tabIndex={contentId ? -1 : undefined} className="neo-app-shell__content">{children}</main>
    </div>
    {navigation}
  </div>;
}

export type DialogProps = {
  open: boolean;
  title: string;
  closeLabel: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
};

export function Dialog({ open, title, closeLabel, onClose, children, className }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);
  return <dialog ref={dialogRef} className={classes('neo-dialog', className)} aria-labelledby={titleId} onClose={onClose}>
    <header className="neo-dialog__header"><h2 id={titleId}>{title}</h2><Button type="button" variant="tertiary" size="sm" onClick={() => dialogRef.current?.close()} aria-label={closeLabel}>{closeLabel}</Button></header>
    <div className="neo-dialog__body">{children}</div>
  </dialog>;
}

function classes(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(' ');
}

export type { NeoDensity, NeoTheme } from '@neoui/core';
