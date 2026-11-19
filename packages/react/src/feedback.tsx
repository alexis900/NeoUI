import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { Button, IconButton } from './Button.js';
import { classes, useFocusTrap } from './utils.js';

export function Alert({
  tone = 'info',
  title,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  tone?: 'info' | 'success' | 'warning' | 'error';
  title?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div
      {...props}
      className={classes('neo-alert', `neo-alert--${tone}`, className)}
      role={props.role ?? (tone === 'error' ? 'alert' : 'status')}
    >
      {title ? <div className="neo-alert__title">{title}</div> : null}
      {children ? <div className="neo-alert__body">{children}</div> : null}
    </div>
  );
}

export type ToastTone = 'info' | 'success' | 'warning' | 'error';

export type ToastInput = {
  title: string;
  description?: string;
  tone?: ToastTone;
  duration?: number;
};

type ToastRecord = ToastInput & { id: string };

type ToastContextValue = {
  notify: (toast: ToastInput) => string;
  dismiss: (id: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

let toastCounter = 0;

export function ToastProvider({
  children,
  max = 4,
  regionLabel,
  closeLabel,
  className,
}: {
  children: ReactNode;
  max?: number;
  regionLabel: string;
  closeLabel: string;
  className?: string;
}) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    (toast: ToastInput) => {
      toastCounter += 1;
      const id = `neo-toast-${toastCounter}`;
      setToasts((current) => [...current, { ...toast, id }].slice(-Math.max(1, max)));
      return id;
    },
    [max],
  );

  return (
    <ToastContext.Provider value={{ notify, dismiss }}>
      {children}
      <div className={classes('neo-toast-region', className)} role="region" aria-label={regionLabel} aria-live="polite">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} closeLabel={closeLabel} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({
  toast,
  closeLabel,
  onDismiss,
}: {
  toast: ToastRecord;
  closeLabel: string;
  onDismiss: (id: string) => void;
}) {
  const [paused, setPaused] = useState(false);
  const remaining = useRef(toast.duration ?? 0);
  const startedAt = useRef(0);

  useEffect(() => {
    if (!toast.duration || toast.duration <= 0 || paused) return;
    startedAt.current = Date.now();
    const timer = window.setTimeout(() => onDismiss(toast.id), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (Date.now() - startedAt.current));
    };
  }, [toast.duration, toast.id, onDismiss, paused]);

  const tone = toast.tone ?? 'info';
  return (
    <div
      className={classes('neo-toast', `neo-toast--${tone}`)}
      role={tone === 'error' ? 'alert' : 'status'}
      data-paused={paused || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="neo-toast__content">
        <div className="neo-toast__title">{toast.title}</div>
        {toast.description ? <div className="neo-toast__description">{toast.description}</div> : null}
      </div>
      <button type="button" className="neo-toast__close" aria-label={closeLabel} onClick={() => onDismiss(toast.id)}>
        <span aria-hidden="true">×</span>
      </button>
    </div>
  );
}

export function useToast(): ToastContextValue {
  const value = useContext(ToastContext);
  if (!value) throw new Error('useToast must be used inside ToastProvider');
  return value;
}

export type DialogProps = {
  open: boolean;
  title: ReactNode;
  closeLabel: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

export function Dialog({ open, title, closeLabel, onClose, children, footer, size = 'md', className }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const generated = useId();
  const titleId = `neo-dialog-${generated}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={classes('neo-dialog', `neo-dialog--${size}`, className)}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
    >
      <header className="neo-dialog__header">
        <h2 className="neo-dialog__title" id={titleId}>
          {title}
        </h2>
        <IconButton label={closeLabel} variant="tertiary" size="sm" onClick={onClose}>
          <span aria-hidden="true">×</span>
        </IconButton>
      </header>
      <div className="neo-dialog__body">{children}</div>
      {footer ? <footer className="neo-dialog__footer">{footer}</footer> : null}
    </dialog>
  );
}

export type ConfirmDialogProps = {
  open: boolean;
  title: ReactNode;
  closeLabel: string;
  children: ReactNode;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onClose: () => void;
  pending?: boolean;
  pendingLabel?: string;
  tone?: 'default' | 'danger';
};

export function ConfirmDialog({
  open,
  title,
  closeLabel,
  children,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onClose,
  pending = false,
  pendingLabel,
  tone = 'default',
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      title={title}
      closeLabel={closeLabel}
      onClose={onClose}
      size="sm"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={pending}>
            {cancelLabel}
          </Button>
          <Button variant={tone === 'danger' ? 'danger' : 'primary'} onClick={onConfirm} loading={pending} loadingLabel={pendingLabel}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      {children}
    </Dialog>
  );
}

export function Drawer({
  open,
  title,
  closeLabel,
  onClose,
  children,
  footer,
  side = 'right',
  className,
}: {
  open: boolean;
  title: ReactNode;
  closeLabel: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  side?: 'left' | 'right';
  className?: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const generated = useId();
  const titleId = `neo-drawer-${generated}`;
  useFocusTrap(open, panelRef, onClose);

  if (!open) return null;
  return (
    <div className={classes('neo-drawer', `neo-drawer--${side}`, className)}>
      <button type="button" className="neo-drawer__scrim" aria-label={closeLabel} tabIndex={-1} onClick={onClose} />
      <div className="neo-drawer__panel" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={panelRef}>
        <header className="neo-drawer__header">
          <h2 className="neo-drawer__title" id={titleId}>
            {title}
          </h2>
          <IconButton label={closeLabel} variant="tertiary" size="sm" onClick={onClose}>
            <span aria-hidden="true">×</span>
          </IconButton>
        </header>
        <div className="neo-drawer__body">{children}</div>
        {footer ? <footer className="neo-drawer__footer">{footer}</footer> : null}
      </div>
    </div>
  );
}

export function Tooltip({ label, children, className }: { label: ReactNode; children: ReactNode; className?: string }) {
  const generated = useId();
  const id = `neo-tooltip-${generated}`;
  return (
    <span className={classes('neo-tooltip', className)} tabIndex={0} aria-describedby={id}>
      {children}
      <span className="neo-tooltip__content" role="tooltip" id={id}>
        {label}
      </span>
    </span>
  );
}

export function Spinner({ label, className }: { label: string; className?: string }) {
  return (
    <span className={classes('neo-spinner', className)} role="status" aria-label={label}>
      <span className="neo-spinner__indicator" aria-hidden="true" />
    </span>
  );
}

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span {...props} className={classes('neo-skeleton', className)} aria-hidden="true" />;
}

export function LoadingState({ label, rows = 3, className }: { label: string; rows?: number; className?: string }) {
  return (
    <section className={classes('neo-loading-state', className)} aria-busy="true" aria-label={label}>
      <Spinner label={label} />
      <div className="neo-loading-state__rows" aria-hidden="true">
        {Array.from({ length: Math.max(1, rows) }, (_, index) => (
          <Skeleton key={index} className="neo-loading-state__row" />
        ))}
      </div>
    </section>
  );
}

export function Progress({
  value,
  max = 100,
  label,
  className,
}: {
  value: number;
  max?: number;
  label: string;
  className?: string;
}) {
  const safe = Math.min(Math.max(0, value), max);
  return (
    <div
      className={classes('neo-progress', className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={safe}
    >
      <span className="neo-progress__bar" style={{ width: `${(safe / max) * 100}%` }} />
    </div>
  );
}
