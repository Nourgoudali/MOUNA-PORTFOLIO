import { motion } from 'framer-motion';
import { Target } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Objective() {
  const { t } = useLanguage();

  return (
    <section
      id="objective"
      className="relative overflow-hidden py-16 sm:py-20 bg-[#102A43] dark:bg-[#0D2136] dark:border-y dark:border-slate-800 logistics-dark-grid text-white transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 end-0 w-72 h-72 rounded-full bg-[#14B8A6]/15 blur-3xl"
      />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#14B8A6] text-xs font-semibold uppercase tracking-[0.14em]">
            <Target className="w-4 h-4" aria-hidden="true" />
            <span>{t.objective.eyebrow}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {t.objective.title}
          </h2>

          <blockquote className="text-lg sm:text-xl lg:text-2xl font-medium text-slate-100 leading-relaxed">
            “{t.objective.statement}”
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
