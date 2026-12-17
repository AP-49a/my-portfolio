import { ArrowUpRight } from 'lucide-react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'text';
type ButtonSurface = 'dark' | 'light';

interface BaseProps {
  variant?: ButtonVariant;
  surface?: ButtonSurface;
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

function getVariantClasses(variant: ButtonVariant, surface: ButtonSurface): string {
  if (variant === 'primary') {
    return 'min-h-[44px] bg-[#D4FA52] text-[#111111] border border-[#D4FA52] hover:bg-[#e1ff78] hover:border-[#e1ff78] px-5 py-2.5 rounded-full font-medium';
  }

  if (variant === 'secondary') {
    if (surface === 'light') {
      return 'min-h-[44px] bg-transparent text-[#111111] border border-[#111111]/25 hover:border-[#111111] hover:bg-[#111111]/5 px-5 py-2.5 rounded-full font-medium';
    }
    return 'min-h-[44px] bg-transparent text-[#F5F5F5] border border-[#303030] hover:border-[#D4FA52] hover:text-[#D4FA52] px-5 py-2.5 rounded-full font-medium';
  }

  // Text variant
  if (surface === 'light') {
    return 'bg-transparent text-[#111111] hover:text-[#111111]/75 px-0 py-1 font-medium';
  }
  return 'bg-transparent text-[#F5F5F5] hover:text-[#D4FA52] px-0 py-1 font-medium';
}

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    surface = 'dark',
    children,
    icon,
    showArrow = false,
    className,
    ...rest
  } = props;

  const baseClasses =
    'group inline-flex items-center justify-center gap-2 text-sm tracking-tight transition-colors duration-200 cursor-pointer select-none whitespace-nowrap';
  const classes = cn(baseClasses, getVariantClasses(variant, surface), className);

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
      surface: _s,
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
