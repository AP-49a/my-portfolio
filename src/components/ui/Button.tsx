import { ArrowUpRight } from 'lucide-react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'text';

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  icon?: ReactNode;
  showArrow?: boolean;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function getVariantClasses(variant: ButtonVariant): string {
  if (variant === 'primary') {
    return 'min-h-[44px] bg-accent text-pearl border border-accent hover:bg-[var(--button-hover-bg)] hover:border-[color:var(--button-hover-bg)] hover:text-[color:var(--button-hover-ink)] px-5 py-2.5 rounded-[4px] font-semibold';
  }

  if (variant === 'secondary') {
    return 'min-h-[44px] bg-transparent text-fg border border-fg/20 hover:border-accent-ink hover:text-accent-ink hover:bg-accent/[0.08] px-5 py-2.5 rounded-[4px] font-medium';
  }

  return 'bg-transparent text-fg hover:text-accent-ink px-0 py-1 font-medium';
}

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    children,
    icon,
    showArrow = false,
    className,
    ...rest
  } = props;

  const baseClasses =
    'group inline-flex items-center justify-center gap-2 text-sm transition-colors duration-200 cursor-pointer select-none whitespace-nowrap';
  const classes = cn(baseClasses, getVariantClasses(variant), className);

  const arrowEl = showArrow ? (
    <ArrowUpRight
      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      aria-hidden="true"
    />
  ) : null;

  if (typeof props.href === 'string') {
    const {
      href,
      variant: _v,
      icon: _i,
      showArrow: _sa,
      className: _c,
      children: _ch,
      ...anchorProps
    } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        <span>{children}</span>
        {icon}
        {arrowEl}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      <span>{children}</span>
      {icon}
      {arrowEl}
    </button>
  );
}
