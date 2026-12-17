import { cn } from '../../utils/cn';

type HeadingVariant = 'metallic' | 'dark' | 'light';

interface SectionHeadingProps {
  title: string;
  number?: string;
  subtitle?: string;
  variant?: HeadingVariant;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  className?: string;
  headingClassName?: string;
}

export function SectionHeading({
  title,
  number,
  subtitle,
  variant = 'metallic',
  as: Tag = 'h2',
  align = 'left',
  className,
  headingClassName,
}: SectionHeadingProps) {
  const variantClass =
    variant === 'metallic'
      ? 'display-heading'
      : variant === 'dark'
        ? 'display-heading-dark'
        : 'display-heading-light';

  const subtitleColor =
    variant === 'dark' ? 'text-[#444444]' : 'text-[#A0A0A0]';

  const numberColor =
    variant === 'dark' ? 'text-[#555555]' : 'text-[#A0A0A0]';

  return (
    <div
      className={cn(
        align === 'center' && 'text-center flex flex-col items-center',
        className
      )}
    >
      {number && (
        <span
          className={cn(
            'font-mono text-xs tracking-[0.2em] uppercase mb-4 block',
            numberColor
          )}
        >
          {number}
        </span>
      )}
      <Tag
        className={cn(
          variantClass,
          'uppercase text-[clamp(2.85rem,7.5vw,6.75rem)]',
          headingClassName
        )}
      >
        {title}
      </Tag>
      {subtitle && (
        <p
          className={cn(
            'mt-5 text-base md:text-lg leading-relaxed max-w-2xl',
            subtitleColor
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
