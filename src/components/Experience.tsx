import { motion } from 'framer-motion';
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardList,
  MapPin,
  ShoppingBag,
  Warehouse,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ExperienceItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

function getExperienceIcon(icon: ExperienceItem['icon']) {
  switch (icon) {
    case 'warehouse':
      return Warehouse;
    case 'briefcase':
      return Briefcase;
    case 'clipboard':
      return ClipboardList;
    case 'building':
      return Building2;
    case 'shopping':
      return ShoppingBag;
  }
}

export function Experience() {
  const { t } = useLanguage();

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 bg-[#F8FAFC] dark:bg-[#081321] border-b border-[#E2E8F0] dark:border-slate-800 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.experience.eyebrow}
          title={t.experience.title}
          subtitle={t.experience.subtitle}
        />

        <div className="relative">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 start-5 sm:start-6 w-px bg-[#E2E8F0] dark:bg-slate-800"
          />

          <div className="space-y-6 sm:space-y-8">
            {t.experience.items.map((item, idx) => {
              const Icon = getExperienceIcon(item.icon);
              const isCurrent = Boolean(item.isCurrent);

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative ps-14 sm:ps-16"
                >
                  {/* Timeline node */}
                  <div
                    className={`absolute start-0 top-5 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center border shadow-sm transition-colors ${
                      isCurrent
                        ? 'bg-[#102A43] dark:bg-[#14B8A6] text-[#14B8A6] dark:text-[#081321] border-[#102A43] dark:border-[#14B8A6]'
                        : 'bg-white dark:bg-[#10243C] text-[#1D4ED8] dark:text-[#38BDF8] border-[#E2E8F0] dark:border-slate-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>

                  {/* Card */}
                  <div
                    className={`rounded-2xl bg-white dark:bg-[#10243C] p-6 sm:p-7 transition-all duration-300 shadow-card hover:shadow-cardHover border ${
                      isCurrent
                        ? 'border-[#14B8A6]/50 ring-1 ring-[#14B8A6]/15'
                        : 'border-[#E2E8F0] dark:border-slate-800'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg sm:text-xl font-bold text-[#102A43] dark:text-white">
                            {item.company}
                          </h3>
                          {isCurrent && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#14B8A6]/15 text-[#0f766e] dark:text-[#2dd4bf]">
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]"
                                aria-hidden="true"
                              />
                              {t.experience.currentBadge}
                            </span>
                          )}
                        </div>
                        <p className="text-base font-semibold text-[#1D4ED8] dark:text-[#38BDF8] mt-1">
                          {item.role}
                        </p>
                      </div>

                      <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 shrink-0">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F8FAFC] dark:bg-[#0B192C] border border-[#E2E8F0] dark:border-slate-700 font-medium text-[#102A43] dark:text-slate-100">
                          <Calendar
                            className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#38BDF8]"
                            aria-hidden="true"
                          />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                          <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" aria-hidden="true" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {item.responsibilities.length > 0 && (
                      <ul className="mt-5 pt-5 border-t border-[#E2E8F0] dark:border-slate-800 space-y-2.5">
                        {item.responsibilities.map((resp, rIdx) => (
                          <li
                            key={rIdx}
                            className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#14B8A6] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed">{resp}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.tags && item.tags.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#102A43]/[0.05] dark:bg-[#0B192C] text-[#102A43] dark:text-slate-200 border border-[#102A43]/10 dark:border-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
