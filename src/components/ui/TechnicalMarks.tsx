import { cn } from '../../utils/cn';

export function CrosshairMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={cn('h-3.5 w-3.5 text-fg/30', className)}
      aria-hidden="true"
    >
      <path d="M8 1V15M1 8H15" stroke="currentColor" strokeWidth="1" />
      <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

