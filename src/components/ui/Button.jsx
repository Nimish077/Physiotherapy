import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

const VARIANTS = {
  primary:
    'bg-brand-navy text-white shadow-[0_10px_24px_-10px_rgba(1,58,99,0.55)] hover:bg-brand-navy-dark hover:shadow-[0_14px_30px_-10px_rgba(1,58,99,0.6)] active:scale-[0.98]',
  teal:
    'bg-brand-teal text-white shadow-[0_10px_24px_-10px_rgba(0,151,157,0.55)] hover:bg-brand-teal-dark hover:shadow-[0_14px_30px_-10px_rgba(0,151,157,0.6)] active:scale-[0.98]',
  outline:
    'border border-brand-navy/20 bg-white/90 text-brand-navy hover:border-brand-teal hover:bg-brand-mint/50 hover:text-brand-navy-dark active:scale-[0.98]',
  outlineLight:
    'border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:border-white/50 active:scale-[0.98]',
  white:
    'bg-white text-brand-navy shadow-[0_12px_28px_-10px_rgba(0,0,0,0.22)] hover:bg-brand-mint hover:text-brand-navy-dark active:scale-[0.98]',
  ghost:
    'text-brand-navy hover:bg-brand-sky hover:text-brand-navy-dark active:scale-[0.98]',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-7 py-3.5 text-[15px] gap-2.5',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  to,
  href,
  type = 'button',
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center rounded-full font-semibold tracking-[-0.01em] transition-all duration-250 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal disabled:pointer-events-none disabled:opacity-55',
    VARIANTS[variant],
    SIZES[size],
    className
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
