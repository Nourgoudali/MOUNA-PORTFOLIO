import { Globe, Mail, MapPin, PackageCheck, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types/portfolio';

const LANGUAGES: { code: Language; name: string }[] = [
  { code: 'fr', name: 'Français' },
  { code: 'en', name: 'English' },
  { code: 'ar', name: 'العربية' },
];

export function Footer() {
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#experience', label: t.nav.experience },
    { href: '#expertise', label: t.nav.expertise },
    { href: '#education', label: t.nav.education },
    { href: '#skills', label: t.nav.skills },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="bg-[#102A43] dark:bg-[#060F1B] text-slate-300 border-t border-white/10 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Identity */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5 text-white">
              <span className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
                <PackageCheck className="w-5 h-5 text-[#14B8A6]" aria-hidden="true" />
              </span>
              <span className="font-bold text-lg tracking-tight">
                {language === 'ar' ? 'وفاق مونة' : 'Wifak Mouna'}
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">{t.footer.role}</p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {t.footer.navigationTitle}
            </h3>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#14B8A6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="tel:+212773613373"
                  className="inline-flex items-center gap-2 hover:text-[#14B8A6] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#14B8A6]" aria-hidden="true" />
                  <span dir="ltr">{t.contact.phoneValue}</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:mounawifak2004@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-[#14B8A6] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                  <span>{t.contact.emailValue}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                <span>{t.contact.locationValue}</span>
              </li>
            </ul>
          </div>

          {/* Language Selector */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#14B8A6]" aria-hidden="true" />
              <span>{t.footer.languageTitle}</span>
            </h3>
            <div className="flex flex-wrap lg:flex-col gap-2">
              {LANGUAGES.map((lang) => {
                const active = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLanguage(lang.code)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-start transition-colors border ${
                      active
                        ? 'bg-[#14B8A6] text-[#102A43] border-[#14B8A6]'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {lang.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center sm:text-start text-xs text-slate-400">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
