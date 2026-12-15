import { motion } from 'framer-motion';
import {
  Activity,
  Boxes,
  Check,
  Laptop,
  ShieldCheck,
  Truck,
  Warehouse,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ExpertiseCategory } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

function getExpertiseIcon(icon: ExpertiseCategory['icon']) {
  switch (icon) {
    case 'boxes':
      return Boxes;
    case 'shield':
      return ShieldCheck;
    case 'warehouse':
      return Warehouse;
    case 'activity':
      return Activity;
    case 'truck':
      return Truck;
    case 'laptop':
      return Laptop;
  }
}

export function LogisticsExpertise() {
  const { t } = useLanguage();

  return (
    <section
      id="expertise"
      className="py-16 sm:py-24 bg-white dark:bg-[#0B192C] border-b border-[#E2E8F0] dark:border-slate-800 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.expertise.eyebrow}
          title={t.expertise.title}
          subtitle={t.expertise.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.expertise.categories.map((category, idx) => {
            const Icon = getExpertiseIcon(category.icon);
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group rounded-2xl bg-[#F8FAFC] dark:bg-[#10243C] border border-[#E2E8F0] dark:border-slate-800 p-6 shadow-card hover:shadow-cardHover hover:bg-white dark:hover:bg-[#132B47] hover:border-[#1D4ED8]/30 dark:hover:border-[#14B8A6]/40 transition-all duration-300"
              >
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#102A43] dark:bg-[#0B192C] text-[#14B8A6] flex items-center justify-center shadow-sm group-hover:bg-[#1D4ED8] group-hover:text-white transition-colors border border-transparent dark:border-slate-700">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#102A43] dark:text-white">
                    {category.title}
                  </h3>
                </div>

                <ul className="space-y-2.5">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span className="mt-1 w-4 h-4 rounded-full bg-[#14B8A6]/15 text-[#0f766e] dark:text-[#2dd4bf] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" aria-hidden="true" />
                      </span>
                      <span className="leading-snug font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-8 text-xs sm:text-sm text-slate-500 dark:text-slate-400 text-center">
          {t.expertise.note}
        </p>
      </div>
    </section>
  );
}
