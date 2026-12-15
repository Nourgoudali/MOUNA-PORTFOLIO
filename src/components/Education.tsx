import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from './SectionHeading';

export function Education() {
  const { t } = useLanguage();

  return (
    <section
      id="education"
      className="py-16 sm:py-24 bg-[#F8FAFC] dark:bg-[#081321] border-b border-[#E2E8F0] dark:border-slate-800 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.education.eyebrow}
          title={t.education.title}
          subtitle={t.education.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.education.items.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl bg-white dark:bg-[#10243C] border border-[#E2E8F0] dark:border-slate-800 p-6 sm:p-7 shadow-card hover:shadow-cardHover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#102A43]/[0.06] dark:bg-[#1D4ED8]/20 text-[#1D4ED8] dark:text-[#38BDF8] flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#102A43] dark:bg-[#0B192C] text-white border border-transparent dark:border-slate-700">
                    <Calendar className="w-3.5 h-3.5 text-[#14B8A6]" aria-hidden="true" />
                    {edu.period}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#102A43] dark:text-white leading-snug">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm sm:text-base font-medium text-[#1D4ED8] dark:text-[#38BDF8]">
                  {edu.institution}
                </p>

                {edu.details && edu.details.length > 0 && (
                  <ul className="mt-4 pt-4 border-t border-[#E2E8F0] dark:border-slate-800 space-y-2">
                    {edu.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#14B8A6] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-[#E2E8F0]/70 dark:border-slate-800 flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" aria-hidden="true" />
                <span>{edu.location}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
