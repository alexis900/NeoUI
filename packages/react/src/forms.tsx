import {
  forwardRef,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { classes } from './utils.js';

type FieldMeta = {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  id?: string;
  className?: string;
};

type ControlProps<T> = FieldMeta & Omit<T, 'id' | 'required' | 'aria-describedby' | 'aria-invalid'>;

function useFieldIds(id: string | undefined, hint: ReactNode, error: ReactNode) {
  const generated = useId();
  const controlId = id ?? `neo-field-${generated}`;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  return {
    controlId,
    hintId,
    errorId,
    describedBy: [hintId, errorId].filter(Boolean).join(' ') || undefined,
  };
}

function FieldFrame({
  label,
  hint,
  error,
  required,
  className,
  controlId,
  hintId,
  errorId,
  children,
}: FieldMeta & {
  controlId: string;
  hintId?: string;
  errorId?: string;
  children: ReactNode;
}) {
  return (
    <div className={classes('neo-field', className)}>
      <label className="neo-field__label" htmlFor={controlId}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {children}
      {hint ? (
        <div className="neo-field__hint" id={hintId}>
          {hint}
        </div>
      ) : null}
      {error ? (
        <div className="neo-field__error" id={errorId}>
          {error}
        </div>
      ) : null}
    </div>
  );
}

export const TextField = forwardRef<HTMLInputElement, ControlProps<InputHTMLAttributes<HTMLInputElement>>>(
  function TextField({ label, hint, error, required, id, className, ...props }, ref) {
    const ids = useFieldIds(id, hint, error);
    return (
      <FieldFrame {...{ label, hint, error, required, className }} {...ids}>
        <input
          {...props}
          ref={ref}
          id={ids.controlId}
          className={classes('neo-control', Boolean(error) && 'neo-control--invalid')}
          required={required}
          aria-required={required || undefined}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={ids.describedBy}
        />
      </FieldFrame>
    );
  },
);

export const TextAreaField = forwardRef<HTMLTextAreaElement, ControlProps<TextareaHTMLAttributes<HTMLTextAreaElement>>>(
  function TextAreaField({ label, hint, error, required, id, className, rows = 4, ...props }, ref) {
    const ids = useFieldIds(id, hint, error);
    return (
      <FieldFrame {...{ label, hint, error, required, className }} {...ids}>
        <textarea
          {...props}
          ref={ref}
          id={ids.controlId}
          rows={rows}
          className={classes('neo-control', 'neo-control--area', Boolean(error) && 'neo-control--invalid')}
          required={required}
          aria-required={required || undefined}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={ids.describedBy}
        />
      </FieldFrame>
    );
  },
);

export const SelectField = forwardRef<HTMLSelectElement, ControlProps<SelectHTMLAttributes<HTMLSelectElement>>>(
  function SelectField({ label, hint, error, required, id, className, children, ...props }, ref) {
    const ids = useFieldIds(id, hint, error);
    return (
      <FieldFrame {...{ label, hint, error, required, className }} {...ids}>
        <select
          {...props}
          ref={ref}
          id={ids.controlId}
          className={classes('neo-control', 'neo-control--select', Boolean(error) && 'neo-control--invalid')}
          required={required}
          aria-required={required || undefined}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={ids.describedBy}
        >
          {children}
        </select>
      </FieldFrame>
    );
  },
);

export const SearchField = forwardRef<HTMLInputElement, Omit<ControlProps<InputHTMLAttributes<HTMLInputElement>>, 'type'>>(
  function SearchField({ className, ...props }, ref) {
    return <TextField {...props} ref={ref} type="search" className={classes('neo-search-field', className)} />;
  },
);

export type PasswordFieldProps = Omit<ControlProps<InputHTMLAttributes<HTMLInputElement>>, 'type'> & {
  showLabel: string;
  hideLabel: string;
};

export const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(function PasswordField(
  { showLabel, hideLabel, label, hint, error, required, id, className, ...props },
  ref,
) {
  const [visible, setVisible] = useState(false);
  const ids = useFieldIds(id, hint, error);
  return (
    <FieldFrame {...{ label, hint, error, required, className }} {...ids}>
      <div className="neo-password">
        <input
          {...props}
          ref={ref}
          id={ids.controlId}
          type={visible ? 'text' : 'password'}
          className={classes('neo-control', Boolean(error) && 'neo-control--invalid')}
          required={required}
          aria-required={required || undefined}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={ids.describedBy}
        />
        <button
          type="button"
          className="neo-password__toggle"
          onClick={() => setVisible((value) => !value)}
          aria-pressed={visible}
          aria-controls={ids.controlId}
        >
          {visible ? hideLabel : showLabel}
        </button>
      </div>
    </FieldFrame>
  );
});

export const Checkbox = forwardRef<
  HTMLInputElement,
  Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: ReactNode; hint?: ReactNode }
>(function Checkbox({ label, hint, id, className, ...props }, ref) {
  const generated = useId();
  const controlId = id ?? `neo-checkbox-${generated}`;
  const hintId = hint ? `${controlId}-hint` : undefined;
  return (
    <div className={classes('neo-checkbox', className)}>
      <input {...props} ref={ref} type="checkbox" id={controlId} aria-describedby={hintId} />
      <div>
        <label htmlFor={controlId}>{label}</label>
        {hint ? (
          <div className="neo-field__hint" id={hintId}>
            {hint}
          </div>
        ) : null}
      </div>
    </div>
  );
});

export type RadioOption = { value: string; label: ReactNode; hint?: ReactNode; disabled?: boolean };

export type RadioGroupProps = {
  legend: ReactNode;
  name: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  className?: string;
};

export function RadioGroup({ legend, name, options, value, onChange, hint, error, required, className }: RadioGroupProps) {
  const generated = useId();
  const hintId = hint ? `neo-radiogroup-${generated}-hint` : undefined;
  const errorId = error ? `neo-radiogroup-${generated}-error` : undefined;
  return (
    <fieldset
      className={classes('neo-fieldset', 'neo-radiogroup', className)}
      aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
      aria-invalid={Boolean(error) || undefined}
      aria-required={required || undefined}
    >
      <legend className="neo-field__label">
        {legend}
        {required ? <span aria-hidden="true"> *</span> : null}
      </legend>
      <div className="neo-radiogroup__options">
        {options.map((option) => {
          const optionId = `${name}-${option.value}`;
          return (
            <div className="neo-radio" key={option.value}>
              <input
                type="radio"
                id={optionId}
                name={name}
                value={option.value}
                checked={value === option.value}
                disabled={option.disabled}
                required={required}
                onChange={() => onChange?.(option.value)}
              />
              <div>
                <label htmlFor={optionId}>{option.label}</label>
                {option.hint ? <div className="neo-field__hint">{option.hint}</div> : null}
              </div>
            </div>
          );
        })}
      </div>
      {hint ? (
        <div className="neo-field__hint" id={hintId}>
          {hint}
        </div>
      ) : null}
      {error ? (
        <div className="neo-field__error" id={errorId}>
          {error}
        </div>
      ) : null}
    </fieldset>
  );
}

export type SwitchProps = {
  label: ReactNode;
  hint?: ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
  className?: string;
};

export function Switch({ label, hint, checked, onCheckedChange, disabled, id, className }: SwitchProps) {
  const generated = useId();
  const controlId = id ?? `neo-switch-${generated}`;
  const labelId = `${controlId}-label`;
  const hintId = hint ? `${controlId}-hint` : undefined;
  return (
    <div className={classes('neo-switch-field', className)}>
      <button
        type="button"
        id={controlId}
        role="switch"
        className="neo-switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        aria-describedby={hintId}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
      >
        <span className="neo-switch__thumb" aria-hidden="true" />
      </button>
      <div>
        <span className="neo-switch-field__label" id={labelId}>
          {label}
        </span>
        {hint ? (
          <div className="neo-field__hint" id={hintId}>
            {hint}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function Fieldset({
  legend,
  hint,
  error,
  children,
  className,
}: {
  legend: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const generated = useId();
  const hintId = hint ? `neo-fieldset-${generated}-hint` : undefined;
  const errorId = error ? `neo-fieldset-${generated}-error` : undefined;
  return (
    <fieldset
      className={classes('neo-fieldset', className)}
      aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
    >
      <legend className="neo-field__label">{legend}</legend>
      {children}
      {hint ? (
        <div className="neo-field__hint" id={hintId}>
          {hint}
        </div>
      ) : null}
      {error ? (
        <div className="neo-field__error" id={errorId}>
          {error}
        </div>
      ) : null}
    </fieldset>
  );
}

export function FormActions({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={classes('neo-form-actions', className)}>{children}</div>;
}
