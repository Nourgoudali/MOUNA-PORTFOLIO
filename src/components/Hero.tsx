import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Package,
  Truck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { downloadCvPdf } from '../utils/generateCvPdf';
import profilePhoto from '../../PROFIL 1.jpeg';

export function Hero() {
  const { language, isRtl, t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="hero"
      className="relative overflow-hidden logistics-grid-bg border-b border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#081321] transition-colors duration-300"
    >
      {/* Subtle logistics gradient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 end-0 w-[460px] h-[460px] rounded-full bg-[#1D4ED8]/[0.06] dark:bg-[#1D4ED8]/[0.14] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 start-0 w-[380px] h-[380px] rounded-full bg-[#14B8A6]/[0.08] dark:bg-[#14B8A6]/[0.12] blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-8 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#102A43]/[0.06] dark:bg-white/[0.08] border border-[#102A43]/10 dark:border-slate-700 text-[#102A43] dark:text-slate-100 text-xs sm:text-sm font-semibold">
              <Truck className="w-4 h-4 text-[#14B8A6]" aria-hidden="true" />
              <span>{t.hero.badge}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-[#102A43] dark:text-white leading-[1.12]">
                {t.hero.name}
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-[#1D4ED8] dark:text-[#38BDF8] leading-snug">
                {t.hero.title}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {t.hero.intro}
            </p>

            {/* Quick metadata pills */}
            <div className="flex flex-wrap gap-3 pt-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#10243C] border border-[#E2E8F0] dark:border-slate-700 shadow-sm text-xs sm:text-sm">
                <MapPin className="w-4 h-4 text-[#14B8A6]" aria-hidden="true" />
                <span className="text-slate-500 dark:text-slate-400">{t.hero.locationLabel}:</span>
                <span className="font-semibold text-[#102A43] dark:text-white">
                  {t.hero.locationValue}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#10243C] border border-[#E2E8F0] dark:border-slate-700 shadow-sm text-xs sm:text-sm">
                <Package className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8]" aria-hidden="true" />
                <span className="text-slate-500 dark:text-slate-400">{t.hero.focusLabel}:</span>
                <span className="font-semibold text-[#102A43] dark:text-white">
                  {t.hero.focusValue}
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#102A43] dark:bg-[#1D4ED8] text-white text-sm font-semibold whitespace-nowrap hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] transition-all shadow-sm hover:shadow-md"
              >
                <span>{t.hero.ctaJourney}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => void downloadCvPdf(language)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#14B8A6] text-[#102A43] text-sm font-bold whitespace-nowrap hover:bg-[#0d9488] hover:text-white transition-all shadow-sm hover:shadow-md"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t.hero.ctaCv}</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#10243C] text-[#102A43] dark:text-white border border-[#E2E8F0] dark:border-slate-700 text-sm font-semibold whitespace-nowrap hover:border-[#1D4ED8] dark:hover:border-[#14B8A6] hover:text-[#1D4ED8] dark:hover:text-[#14B8A6] transition-all shadow-sm"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{t.hero.ctaContact}</span>
                <DirectionalArrow className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-4 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[225px] sm:max-w-[245px] lg:max-w-[260px]">
              {/* Subtle geometric backdrop frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-3xl bg-gradient-to-br from-[#102A43] via-[#1D4ED8] to-[#14B8A6] opacity-15 dark:opacity-30 blur-sm"
              />
              <div className="relative bg-white dark:bg-[#10243C] p-2.5 rounded-2xl border border-[#E2E8F0] dark:border-slate-700 shadow-card">
                <div className="relative aspect-[5/6] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                  {!imgError ? (
                    <img
                      src={profilePhoto}
                      alt={t.hero.photoAlt}
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#102A43] text-white p-6 text-center">
                      <span className="w-20 h-20 rounded-full bg-[#14B8A6]/20 border border-[#14B8A6]/40 flex items-center justify-center text-2xl font-bold text-[#14B8A6] mb-3">
                        WM
                      </span>
                      <span className="font-bold text-lg">{t.hero.name}</span>
                      <span className="text-xs text-slate-300 mt-1">{t.hero.title}</span>
                    </div>
                  )}
                </div>

                {/* Subtle bottom corporate strip */}
                <div className="mt-3 px-2 py-1.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#102A43] dark:text-white">Wifak Mouna</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#14B8A6]">
                    <span className="w-2 h-2 rounded-full bg-[#14B8A6]" aria-hidden="true" />
                    {t.hero.locationValue}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
