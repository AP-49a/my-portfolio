import { cn } from '../../utils/cn';

interface SectionHeadingProps {
  title: string;
  label?: string;
  subtitle?: string;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  className?: string;
  headingClassName?: string;
}

export function SectionHeading({
  title,
  label,
  subtitle,
  as: Tag = 'h2',
  align = 'left',
  className,
  headingClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === 'center' && 'text-center flex flex-col items-center',
        className
      )}
    >
      {label && (
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink mb-4 block">
          {label}
        </span>
      )}
      <Tag
        className={cn(
          'display-heading uppercase text-[clamp(2.75rem,7.2vw,6.4rem)]',
          headingClassName
        )}
      >
        {title}
      </Tag>
      {subtitle && (
        <p className="mt-5 text-base md:text-lg leading-relaxed max-w-2xl text-fg/65">
          {subtitle}
        </p>
      )}
    </div>
  );
}
