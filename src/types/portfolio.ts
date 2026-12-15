export type Language = 'fr' | 'en' | 'ar';

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  isCurrent?: boolean;
  icon: 'warehouse' | 'briefcase' | 'clipboard' | 'building' | 'shopping';
  responsibilities: string[];
  tags?: string[];
}

export interface ExpertiseCategory {
  id: string;
  title: string;
  icon: 'boxes' | 'shield' | 'warehouse' | 'activity' | 'truck' | 'laptop';
  items: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  details?: string[];
}

export interface PersonalSkillItem {
  id: string;
  label: string;
  icon: 'users' | 'lightbulb' | 'folder' | 'clock' | 'check' | 'shield';
}

export interface LanguageSkillItem {
  id: string;
  name: string;
  level: string;
  tier: 1 | 2 | 3;
}

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    experience: string;
    expertise: string;
    education: string;
    skills: string;
    contact: string;
    downloadCv: string;
    switchToDark: string;
    switchToLight: string;
  };
  hero: {
    badge: string;
    name: string;
    title: string;
    intro: string;
    ctaJourney: string;
    ctaCv: string;
    ctaContact: string;
    locationLabel: string;
    locationValue: string;
    focusLabel: string;
    focusValue: string;
    photoAlt: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    highlightsTitle: string;
    highlights: {
      label: string;
      value: string;
    }[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currentBadge: string;
    items: ExperienceItem[];
  };
  expertise: {
    eyebrow: string;
    title: string;
    subtitle: string;
    note: string;
    categories: ExpertiseCategory[];
  };
  education: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: EducationItem[];
  };
  skillsSection: {
    eyebrow: string;
    title: string;
    personalTitle: string;
    languagesTitle: string;
    personalSkills: PersonalSkillItem[];
    languages: LanguageSkillItem[];
  };
  objective: {
    eyebrow: string;
    title: string;
    statement: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    infoTitle: string;
    nameLabel: string;
    nameValue: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    locationLabel: string;
    locationValue: string;
    formTitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    submit: string;
    submitting: string;
    directMailCta: string;
    validation: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      subjectRequired: string;
      messageRequired: string;
      messageMin: string;
    };
    status: {
      successTitle: string;
      successMessage: string;
      errorTitle: string;
      errorMessage: string;
      sendAnother: string;
    };
  };
  footer: {
    role: string;
    navigationTitle: string;
    contactTitle: string;
    languageTitle: string;
    copyright: string;
  };
}
