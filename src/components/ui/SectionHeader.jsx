import { motion } from 'framer-motion';
import { Badge } from './Badge';
import { cn } from '../../lib/utils';
import { fadeUp, VIEWPORT_CONFIG } from '../../lib/motion';

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  tone = 'dark',
  className,
}) {
  const isCentered = align === 'center';
  const isLight = tone === 'light';

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={cn(
        'max-w-2xl',
        isCentered ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {eyebrow && (
        <Badge tone={isLight ? 'light' : 'teal'} dot className="mb-4 uppercase">
          {eyebrow}
        </Badge>
      )}
      <h2
        className={cn(
          'text-3xl font-bold leading-[1.15] tracking-[-0.025em] sm:text-4xl lg:text-[2.65rem]',
          isLight ? 'text-white' : 'text-brand-navy'
        )}
      >
        {title}{' '}
        {highlight && (
          <span className={isLight ? 'text-brand-teal-light' : 'text-brand-teal'}>
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-[17px]',
            isLight ? 'text-slate-200/90' : 'text-slate-600'
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
