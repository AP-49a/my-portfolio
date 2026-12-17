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
          'inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#171717]/80 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A0A0A0]',
          className
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#777C83]" aria-hidden="true" />
        <span>{neutralLabel}</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-[#D4FA52]/35 bg-[#171717]/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F5F5F5]',
        className
      )}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4FA52] opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4FA52]" />
      </span>
      <span>{label}</span>
    </div>
  );
}
