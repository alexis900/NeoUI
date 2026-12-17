import { forwardRef } from 'react';
import { Button, type ButtonProps } from './Button.js';
import { classes } from './utils.js';

export type SignInButtonProps = Omit<ButtonProps, 'children' | 'onClick'> & {
  /** Visible label supplied and translated by the consumer. */
  label: string;
  /** Starts the sign-in flow when the user activates the button. */
  onSignIn: () => void;
};

/**
 * Primary action for delegated sign-in flows. The consumer supplies the
 * translated label and navigation; the component owns no provider policy.
 */
export const SignInButton = forwardRef<HTMLButtonElement, SignInButtonProps>(function SignInButton(
  { label, onSignIn, className, variant = 'primary', ...props },
  ref,
) {
  return (
    <Button
      {...props}
      ref={ref}
      variant={variant}
      className={classes('neo-sign-in-button', className)}
      onClick={onSignIn}
    >
      {label}
    </Button>
  );
});
