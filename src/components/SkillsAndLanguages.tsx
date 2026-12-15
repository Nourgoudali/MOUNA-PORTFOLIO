import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  FolderKanban,
  Languages as LanguagesIcon,
  Lightbulb,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PersonalSkillItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

function getSkillIcon(icon: PersonalSkillItem['icon']) {
  switch (icon) {
    case 'users':
      return Users;
    case 'lightbulb':
      return Lightbulb;
    case 'folder':
      return FolderKanban;
    case 'clock':
      return Clock;
    case 'check':
      return CheckCircle2;
    case 'shield':
      return ShieldCheck;
  }
}

export function SkillsAndLanguages() {
  const { t } = useLanguage();

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 bg-white dark:bg-[#0B192C] border-b border-[#E2E8F0] dark:border-slate-800 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.skillsSection.eyebrow} title={t.skillsSection.title} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Section 06: Personal Skills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <h3 className="text-lg font-bold text-[#102A43] dark:text-white mb-5">
              {t.skillsSection.personalTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.skillsSection.personalSkills.map((skill) => {
                const Icon = getSkillIcon(skill.icon);
                return (
                  <div
                    key={skill.id}
                    className="flex items-center gap-3.5 p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#10243C] border border-[#E2E8F0] dark:border-slate-800 hover:bg-white dark:hover:bg-[#132B47] hover:border-[#1D4ED8]/30 dark:hover:border-[#14B8A6]/40 hover:shadow-card transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#102A43] dark:bg-[#0B192C] text-[#14B8A6] flex items-center justify-center shrink-0 border border-transparent dark:border-slate-700">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-semibold text-sm sm:text-base text-[#102A43] dark:text-slate-100">
                      {skill.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Section 07: Languages */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <h3 className="text-lg font-bold text-[#102A43] dark:text-white mb-5">
              {t.skillsSection.languagesTitle}
            </h3>
            <div className="rounded-2xl bg-[#F8FAFC] dark:bg-[#10243C] border border-[#E2E8F0] dark:border-slate-800 p-6 shadow-card space-y-4">
              {t.skillsSection.languages.map((lang) => (
                <div
                  key={lang.id}
                  className="p-4 rounded-xl bg-white dark:bg-[#0B192C] border border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#1D4ED8]/10 dark:bg-[#1D4ED8]/20 text-[#1D4ED8] dark:text-[#38BDF8] flex items-center justify-center shrink-0">
                      <LanguagesIcon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold text-[#102A43] dark:text-white text-sm sm:text-base">
                        {lang.name}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        {lang.level}
                      </p>
                    </div>
                  </div>

                  {/* Simple 3-step indicator without invented percentages */}
                  <div className="flex items-center gap-1.5" aria-label={lang.level}>
                    {[1, 2, 3].map((step) => (
                      <span
                        key={step}
                        className={`w-2.5 h-2.5 rounded-full ${
                          step <= lang.tier
                            ? 'bg-[#14B8A6]'
                            : 'bg-[#E2E8F0] dark:bg-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
