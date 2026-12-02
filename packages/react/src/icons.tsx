export type IconProps = {
  size?: number;
  className?: string;
};

function base(size: number, className?: string) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 16 16',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
    focusable: false,
  };
}

/** Outline sun, used by a light/dark theme switch. */
export function SunIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <circle cx="8" cy="8" r="2.75" />
      <line x1="8" y1="3.25" x2="8" y2="2" />
      <line x1="11.36" y1="4.64" x2="12.24" y2="3.76" />
      <line x1="12.75" y1="8" x2="14" y2="8" />
      <line x1="11.36" y1="11.36" x2="12.24" y2="12.24" />
      <line x1="8" y1="12.75" x2="8" y2="14" />
      <line x1="4.64" y1="11.36" x2="3.76" y2="12.24" />
      <line x1="3.25" y1="8" x2="2" y2="8" />
      <line x1="4.64" y1="4.64" x2="3.76" y2="3.76" />
    </svg>
  );
}

/** Outline moon, used by a light/dark theme switch. */
export function MoonIcon({ size = 20, className }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M13.5 9.5 A5.75 5.75 0 1 1 6.5 2.5 A5 5 0 0 0 13.5 9.5 Z" />
    </svg>
  );
}
