import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import { classes } from './utils.js';

export function Breadcrumb({
  items,
  label,
  className,
}: {
  items: Array<{ label: ReactNode; href?: string }>;
  label: string;
  className?: string;
}) {
  return (
    <nav className={classes('neo-breadcrumb', className)} aria-label={label}>
      <ol>
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <li key={index}>
              {item.href && !current ? (
                <a href={item.href}>{item.label}</a>
              ) : (
                <span aria-current={current ? 'page' : undefined}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export type TabItem = { id: string; label: ReactNode; content?: ReactNode };

export function Tabs({
  items,
  activeId,
  onChange,
  label,
  className,
}: {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  label: string;
  className?: string;
}) {
  const generated = useId();
  const base = `neo-tabs-${generated}`;
  function onKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>, index: number) {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % items.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + items.length) % items.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = items.length - 1;
    const target = items[next];
    if (!target) return;
    onChange(target.id);
    document.getElementById(`${base}-tab-${target.id}`)?.focus();
  }

  return (
    <div className={classes('neo-tabs', className)}>
      <div className="neo-tabs__list" role="tablist" aria-label={label}>
        {items.map((item, index) => {
          const selected = item.id === activeId;
          return (
            <button
              key={item.id}
              id={`${base}-tab-${item.id}`}
              type="button"
              role="tab"
              className={classes('neo-tabs__tab', selected && 'neo-tabs__tab--active')}
              aria-selected={selected}
              aria-controls={`${base}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(item.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          id={`${base}-panel-${item.id}`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${item.id}`}
          hidden={item.id !== activeId}
          tabIndex={0}
          className="neo-tabs__panel"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

const MenuCloseContext = createContext<(() => void) | null>(null);

export function Menu({
  label,
  triggerLabel,
  children,
  align = 'start',
  className,
  defaultOpen = false,
}: {
  /** Visible trigger content. */
  label: ReactNode;
  /** Accessible name for the trigger when the visible content is not text. */
  triggerLabel?: string;
  children: ReactNode;
  align?: 'start' | 'end';
  className?: string;
  /** Initial panel state. The component remains uncontrolled afterwards. */
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className={classes('neo-menu', className)} ref={containerRef}>
      <button
        type="button"
        className="neo-menu__trigger"
        aria-haspopup="menu"
        aria-label={triggerLabel}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <span className="neo-menu__chevron" aria-hidden="true">
          ▾
        </span>
      </button>
      {open ? (
        <div className={classes('neo-menu__panel', `neo-menu__panel--${align}`)} role="menu">
          <MenuCloseContext.Provider value={() => setOpen(false)}>
            {children}
          </MenuCloseContext.Provider>
        </div>
      ) : null}
    </div>
  );
}

export function MenuItem({
  children,
  onSelect,
  danger = false,
  disabled = false,
}: {
  children: ReactNode;
  onSelect?: () => void;
  danger?: boolean;
  disabled?: boolean;
}) {
  const closeMenu = useContext(MenuCloseContext);
  return (
    <button
      type="button"
      role="menuitem"
      className={classes('neo-menu__item', danger && 'neo-menu__item--danger')}
      disabled={disabled}
      onClick={() => {
        onSelect?.();
        closeMenu?.();
      }}
    >
      {children}
    </button>
  );
}
