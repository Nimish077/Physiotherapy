import { cn } from '../../lib/utils';

const TONES = {
  teal: 'bg-brand-mint text-brand-teal-dark border-brand-teal/20',
  navy: 'bg-brand-sky text-brand-navy border-brand-navy/15',
  light: 'bg-white/12 text-white border-white/20 backdrop-blur-sm',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
};

export function Badge({ children, tone = 'teal', className, dot = false }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wide',
        TONES[tone],
        className
      )}
    >
      {dot && (
        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      )}
      {children}
    </span>
  );
}
