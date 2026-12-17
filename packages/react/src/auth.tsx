import type { ReactNode } from 'react';
import { Card } from './layout.js';
import { classes } from './utils.js';

export type AuthLayoutProps = {
  /** Content of the access card. */
  children: ReactNode;
  /** Secondary information rendered below the main action. */
  footer?: ReactNode;
  /** Optional control rendered at the top-right corner of the card, such as a theme switch. */
  corner?: ReactNode;
  className?: string;
  /** Root element. Use `div` only when embedding the layout inside another landmark. */
  as?: 'main' | 'div';
};

/** Centered access surface shared by delegated sign-in screens. */
export function AuthLayout({ children, footer, corner, className, as = 'main' }: AuthLayoutProps) {
  const content = (
    <Card className="neo-auth-layout__card">
      {corner ? <div className="neo-auth-layout__corner">{corner}</div> : null}
      {children}
      {footer ? <footer className="neo-auth-layout__footer">{footer}</footer> : null}
    </Card>
  );
  return as === 'div' ? (
    <div className={classes('neo-auth-layout', className)}>{content}</div>
  ) : (
    <main id="neo-main" className={classes('neo-auth-layout', className)}>
      {content}
    </main>
  );
}

export type AuthHeaderProps = {
  /** Access screen heading. */
  title: ReactNode;
  /** Short explanation of the delegated authentication flow. */
  description?: ReactNode;
  className?: string;
};

/** Title and supporting copy for an access screen. */
export function AuthHeader({ title, description, className }: AuthHeaderProps) {
  return (
    <div className={classes('neo-auth-layout__header', className)}>
      <h1>{title}</h1>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
