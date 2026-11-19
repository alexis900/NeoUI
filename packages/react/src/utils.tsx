import { useEffect, type ReactNode, type RefObject } from 'react';

export function classes(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}

/** Hides content visually while keeping it available to assistive technology. */
export function VisuallyHidden({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={classes('neo-visually-hidden', className)}>{children}</span>;
}

/** First focusable element of the application; lets keyboard users skip navigation. */
export function SkipLink({ href = '#neo-main', children, className }: { href?: string; children: ReactNode; className?: string }) {
  return (
    <a className={classes('neo-skip-link', className)} href={href}>
      {children}
    </a>
  );
}

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * Traps focus inside an overlay while active and restores the previous focus on
 * close. Only runs in the browser, so server rendering stays side-effect free.
 */
export function useFocusTrap<T extends HTMLElement>(
  active: boolean,
  containerRef: RefObject<T | null>,
  onEscape?: () => void,
): void {
  useEffect(() => {
    if (!active) return;
    const container = containerRef.current;
    if (!container) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusable = () =>
      Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => !element.hasAttribute('hidden') && element.getAttribute('aria-hidden') !== 'true',
      );

    focusable()[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onEscape?.();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusable();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [active, containerRef, onEscape]);
}
