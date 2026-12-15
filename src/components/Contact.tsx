import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from './SectionHeading';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { t } = useLanguage();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [lastSubmitted, setLastSubmitted] = useState<FormValues | null>(null);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = t.contact.validation.nameRequired;
    }
    if (!form.email.trim()) {
      nextErrors.email = t.contact.validation.emailRequired;
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = t.contact.validation.emailInvalid;
    }
    if (!form.subject.trim()) {
      nextErrors.subject = t.contact.validation.subjectRequired;
    }
    if (!form.message.trim()) {
      nextErrors.message = t.contact.validation.messageRequired;
    } else if (form.message.trim().length < 10) {
      nextErrors.message = t.contact.validation.messageMin;
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    try {
      setLastSubmitted({ ...values });
      setStatus('success');
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setStatus('error');
    }
  };

  const buildMailtoHref = () => {
    const data = lastSubmitted ?? values;
    const subject = encodeURIComponent(data.subject || 'Contact Portfolio - Wifak Mouna');
    const body = encodeURIComponent(
      `${data.name ? `${data.name} (${data.email})\n\n` : ''}${data.message || ''}`
    );
    return `mailto:mounawifak2004@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-[#F8FAFC] dark:bg-[#081321] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-[#102A43] dark:bg-[#10243C] dark:border dark:border-slate-800 text-white p-6 sm:p-8 shadow-card h-full flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-6">{t.contact.infoTitle}</h3>

                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/10 text-[#14B8A6] flex items-center justify-center shrink-0">
                      <User className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-300">
                        {t.contact.nameLabel}
                      </p>
                      <p className="font-semibold text-base mt-0.5">{t.contact.nameValue}</p>
                    </div>
                  </div>

                  <a
                    href="tel:+212773613373"
                    className="flex items-start gap-3.5 group rounded-xl p-2 -mx-2 hover:bg-white/5 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 text-[#14B8A6] flex items-center justify-center shrink-0 group-hover:bg-[#14B8A6] group-hover:text-[#102A43] transition-colors">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-300">
                        {t.contact.phoneLabel}
                      </p>
                      <p
                        dir="ltr"
                        className="font-semibold text-base mt-0.5 group-hover:text-[#14B8A6] transition-colors"
                      >
                        {t.contact.phoneValue}
                      </p>
                    </div>
                  </a>

                  <a
                    href="mailto:mounawifak2004@gmail.com"
                    className="flex items-start gap-3.5 group rounded-xl p-2 -mx-2 hover:bg-white/5 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 text-[#14B8A6] flex items-center justify-center shrink-0 group-hover:bg-[#14B8A6] group-hover:text-[#102A43] transition-colors">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-slate-300">
                        {t.contact.emailLabel}
                      </p>
                      <p className="font-semibold text-base mt-0.5 break-all group-hover:text-[#14B8A6] transition-colors">
                        {t.contact.emailValue}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/10 text-[#14B8A6] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-300">
                        {t.contact.locationLabel}
                      </p>
                      <p className="font-semibold text-base mt-0.5">{t.contact.locationValue}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <a
                  href="mailto:mounawifak2004@gmail.com"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#14B8A6] text-[#102A43] font-bold text-sm hover:bg-white transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{t.contact.directMailCta}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl bg-white dark:bg-[#10243C] border border-[#E2E8F0] dark:border-slate-800 p-6 sm:p-8 shadow-card">
              <h3 className="text-xl font-bold text-[#102A43] dark:text-white mb-6">
                {t.contact.formTitle}
              </h3>

              {status === 'success' ? (
                <div className="rounded-xl bg-[#14B8A6]/10 border border-[#14B8A6]/40 p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#0f766e] dark:text-[#2dd4bf] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-[#102A43] dark:text-white text-base">
                        {t.contact.status.successTitle}
                      </h4>
                      <p className="text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                        {t.contact.status.successMessage}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#102A43] dark:bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>{t.contact.directMailCta}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#0B192C] text-[#102A43] dark:text-white text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      {t.contact.status.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {status === 'error' && (
                    <div
                      role="alert"
                      className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 p-4 flex items-start gap-3 text-red-800 dark:text-red-200"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-semibold">{t.contact.status.errorTitle}</p>
                        <p className="mt-0.5">{t.contact.status.errorMessage}</p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#102A43] dark:text-slate-100 mb-1.5"
                      >
                        {t.contact.fields.name}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder={t.contact.fields.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-[#F8FAFC] dark:bg-[#0B192C] text-[#1E293B] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#0B192C] focus:outline-none focus:ring-2 transition-all ${
                          errors.name
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-[#E2E8F0] dark:border-slate-700 focus:border-[#1D4ED8] dark:focus:border-[#14B8A6] focus:ring-[#1D4ED8]/15 dark:focus:ring-[#14B8A6]/20'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#102A43] dark:text-slate-100 mb-1.5"
                      >
                        {t.contact.fields.email}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder={t.contact.fields.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-[#F8FAFC] dark:bg-[#0B192C] text-[#1E293B] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#0B192C] focus:outline-none focus:ring-2 transition-all ${
                          errors.email
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-[#E2E8F0] dark:border-slate-700 focus:border-[#1D4ED8] dark:focus:border-[#14B8A6] focus:ring-[#1D4ED8]/15 dark:focus:ring-[#14B8A6]/20'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-[#102A43] dark:text-slate-100 mb-1.5"
                    >
                      {t.contact.fields.subject}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder={t.contact.fields.subjectPlaceholder}
                      aria-invalid={Boolean(errors.subject)}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-[#F8FAFC] dark:bg-[#0B192C] text-[#1E293B] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#0B192C] focus:outline-none focus:ring-2 transition-all ${
                        errors.subject
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-[#E2E8F0] dark:border-slate-700 focus:border-[#1D4ED8] dark:focus:border-[#14B8A6] focus:ring-[#1D4ED8]/15 dark:focus:ring-[#14B8A6]/20'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#102A43] dark:text-slate-100 mb-1.5"
                    >
                      {t.contact.fields.message}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder={t.contact.fields.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-[#F8FAFC] dark:bg-[#0B192C] text-[#1E293B] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#0B192C] focus:outline-none focus:ring-2 transition-all resize-y ${
                        errors.message
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-[#E2E8F0] dark:border-slate-700 focus:border-[#1D4ED8] dark:focus:border-[#14B8A6] focus:ring-[#1D4ED8]/15 dark:focus:ring-[#14B8A6]/20'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#102A43] dark:hover:bg-[#14B8A6] dark:hover:text-[#081321] disabled:opacity-60 transition-colors shadow-sm"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{status === 'submitting' ? t.contact.submitting : t.contact.submit}</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
