import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'start' | 'center';
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'start',
  light = false,
}: SectionHeadingProps) {
  const alignmentClass = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`mb-12 ${alignmentClass}`}
    >
      <div
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] mb-3 ${
          light ? 'text-[#14B8A6]' : 'text-[#1D4ED8] dark:text-[#38BDF8]'
        } ${align === 'center' ? 'justify-center' : ''}`}
      >
        <span className="h-1.5 w-6 rounded-full bg-[#14B8A6]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`text-3xl sm:text-4xl font-bold tracking-tight ${
          light ? 'text-white' : 'text-[#102A43] dark:text-white'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base sm:text-lg leading-relaxed ${
            light ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
