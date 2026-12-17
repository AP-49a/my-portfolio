import { cn } from '../../utils/cn';

interface StatusBadgeProps {
  enabled: boolean;
  label: string;
  neutralLabel?: string;
  className?: string;
}

export function StatusBadge({
  enabled,
  label,
  neutralLabel = 'KOLKATA · IN THE LAB',
  className,
}: StatusBadgeProps) {
  if (!enabled) {
    return (
      <div
        className={cn(
          'inline-flex items-center gap-2 rounded-[4px] border border-fg/15 bg-fg/[0.03] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg/65',
          className
        )}
      >
        <span className="h-1.5 w-1.5 bg-accent/80" aria-hidden="true" />
        <span>{neutralLabel}</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-[4px] border border-accent/40 bg-accent/[0.08] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-fg',
        className
      )}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-60" />
        <span className="relative inline-flex h-2 w-2 bg-accent" />
      </span>
      <span>{label}</span>
    </div>
  );
}
