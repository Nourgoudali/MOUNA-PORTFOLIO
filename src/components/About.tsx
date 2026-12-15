import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, GraduationCap, MapPin, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from './SectionHeading';

const HIGHLIGHT_ICONS = [GraduationCap, Briefcase, Layers, MapPin];

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-white dark:bg-[#0B192C] border-b border-[#E2E8F0] dark:border-slate-800 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5"
          >
            {t.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base sm:text-[1.06rem] text-slate-700 dark:text-slate-300 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Operational Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-[#F8FAFC] dark:bg-[#10243C] border border-[#E2E8F0] dark:border-slate-800 p-6 sm:p-7 shadow-card">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E2E8F0] dark:border-slate-700">
                <h3 className="text-base font-bold text-[#102A43] dark:text-white">
                  {t.about.highlightsTitle}
                </h3>
                <CheckCircle2 className="w-5 h-5 text-[#14B8A6]" aria-hidden="true" />
              </div>

              <div className="space-y-4">
                {t.about.highlights.map((item, idx) => {
                  const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3.5 p-3 rounded-xl bg-white dark:bg-[#0B192C] border border-[#E2E8F0]/80 dark:border-slate-800"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#102A43]/[0.06] dark:bg-[#1D4ED8]/20 text-[#1D4ED8] dark:text-[#38BDF8] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {item.label}
                        </p>
                        <p className="text-sm font-semibold text-[#102A43] dark:text-slate-100 mt-0.5 leading-snug">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
