import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { classes } from './utils.js';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  loadingLabel?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant = 'primary',
    size = 'md',
    loading = false,
    loadingLabel,
    leadingIcon,
    trailingIcon,
    disabled,
    children,
    type = 'button',
    ...props
  },
  ref,
) {
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      className={classes('neo-button', `neo-button--${variant}`, `neo-button--${size}`, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading ? <span className="neo-button__spinner" aria-hidden="true" /> : leadingIcon}
      {loading ? (loadingLabel ?? children) : children}
      {!loading && trailingIcon}
    </button>
  );
});

export type IconButtonProps = Omit<ButtonProps, 'children' | 'leadingIcon' | 'trailingIcon'> & {
  /** Accessible name. Icon-only controls must always provide one. */
  label: string;
  children: ReactNode;
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, className, size = 'md', ...props },
  ref,
) {
  return (
    <Button
      {...props}
      ref={ref}
      size={size}
      className={classes('neo-icon-button', className)}
      aria-label={label}
    >
      {props.children}
    </Button>
  );
});
