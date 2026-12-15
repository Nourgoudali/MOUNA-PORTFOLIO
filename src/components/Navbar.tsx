import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Globe, Menu, Moon, PackageCheck, Sun, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { Language } from '../types/portfolio';
import { downloadCvPdf } from '../utils/generateCvPdf';

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'AR' },
];

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'experience', label: t.nav.experience },
    { id: 'expertise', label: t.nav.expertise },
    { id: 'education', label: t.nav.education },
    { id: 'skills', label: t.nav.skills },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', 'about', 'experience', 'expertise', 'education', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleCvDownload = () => {
    void downloadCvPdf(language);
  };

  const themeLabel = isDark ? t.nav.switchToLight : t.nav.switchToDark;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-[#0B192C]/95 backdrop-blur-md border-b border-[#E2E8F0] dark:border-slate-800 shadow-sm'
          : 'bg-[#F8FAFC]/90 dark:bg-[#081321]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3"
      >
        {/* Brand */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-lg"
        >
          <span className="w-9 h-9 rounded-lg bg-[#102A43] dark:bg-[#132C4A] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#1D4ED8] transition-colors border border-transparent dark:border-slate-700">
            <PackageCheck className="w-5 h-5 text-[#14B8A6]" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight whitespace-nowrap">
            <span className="font-bold text-sm sm:text-base tracking-tight text-[#102A43] dark:text-white">
              {language === 'ar' ? 'وفاق مونة' : 'Wifak Mouna'}
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hidden xl:block">
              {language === 'ar'
                ? 'اللوجستيك وسلسلة الإمداد'
                : language === 'en'
                  ? 'Logistics Operations'
                  : 'Exploitation Logistique'}
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-2.5 xl:px-3 py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap rounded-lg transition-colors ${
                  isActive
                    ? 'text-[#102A43] dark:text-white'
                    : 'text-slate-600 hover:text-[#102A43] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-[#14B8A6]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="p-2 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#13263E] text-[#102A43] dark:text-amber-300 hover:border-[#1D4ED8] dark:hover:border-[#14B8A6] transition-colors shadow-sm shrink-0"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center bg-[#E2E8F0]/70 dark:bg-[#13263E] p-1 rounded-lg border border-[#E2E8F0] dark:border-slate-700 shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 mx-1.5" aria-hidden="true" />
            {LANGUAGES.map((lang) => {
              const selected = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  aria-pressed={selected}
                  className={`px-2 py-1 text-xs font-semibold rounded-md transition-all whitespace-nowrap ${
                    selected
                      ? 'bg-[#102A43] dark:bg-[#14B8A6] text-white dark:text-[#081321] shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#102A43] dark:hover:text-white'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCvDownload}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 bg-[#1D4ED8] text-white hover:bg-[#102A43] dark:hover:bg-[#14B8A6] dark:hover:text-[#081321] transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.nav.downloadCv}</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="p-2 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#13263E] text-[#102A43] dark:text-amber-300"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center bg-[#E2E8F0]/70 dark:bg-[#13263E] p-0.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700"
          >
            {LANGUAGES.map((lang) => {
              const selected = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  aria-pressed={selected}
                  className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-all ${
                    selected
                      ? 'bg-[#102A43] dark:bg-[#14B8A6] text-white dark:text-[#081321]'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
            className="p-2 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#13263E] text-[#102A43] dark:text-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-white dark:bg-[#0B192C] border-b border-[#E2E8F0] dark:border-slate-800"
          >
            <div className="px-4 py-4 space-y-1.5">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-[#102A43]/5 dark:bg-white/10 text-[#102A43] dark:text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleCvDownload();
                }}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#1D4ED8] text-white hover:bg-[#102A43] transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t.nav.downloadCv}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
