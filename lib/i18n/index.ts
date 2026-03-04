import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

// Import translation files
import enCommon from '@/locales/en/common.json';
import enProfile from '@/locales/en/profile.json';
import enToday from '@/locales/en/today.json';
import enLearn from '@/locales/en/learn.json';
import enActivities from '@/locales/en/activities.json';
import enExercises from '@/locales/en/content/exercises.json';
import enMethods from '@/locales/en/content/methods.json';

import esCommon from '@/locales/es/common.json';
import esProfile from '@/locales/es/profile.json';
import esToday from '@/locales/es/today.json';
import esLearn from '@/locales/es/learn.json';
import esActivities from '@/locales/es/activities.json';
import esExercises from '@/locales/es/content/exercises.json';
import esMethods from '@/locales/es/content/methods.json';

import frCommon from '@/locales/fr/common.json';
import frProfile from '@/locales/fr/profile.json';
import frToday from '@/locales/fr/today.json';
import frLearn from '@/locales/fr/learn.json';
import frActivities from '@/locales/fr/activities.json';
import frExercises from '@/locales/fr/content/exercises.json';
import frMethods from '@/locales/fr/content/methods.json';

export const SUPPORTED_LANGUAGES = ['en', 'es', 'fr'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];
export type LanguageSetting = SupportedLanguage | 'system';

export const LANGUAGE_NAMES: Record<SupportedLanguage, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
};

const resources = {
  en: {
    common: enCommon,
    profile: enProfile,
    today: enToday,
    learn: enLearn,
    activities: enActivities,
    exercises: enExercises,
    methods: enMethods,
  },
  es: {
    common: esCommon,
    profile: esProfile,
    today: esToday,
    learn: esLearn,
    activities: esActivities,
    exercises: esExercises,
    methods: esMethods,
  },
  fr: {
    common: frCommon,
    profile: frProfile,
    today: frToday,
    learn: frLearn,
    activities: frActivities,
    exercises: frExercises,
    methods: frMethods,
  },
};

/**
 * Get the device's preferred language, falling back to 'en' if not supported
 */
export function getDeviceLanguage(): SupportedLanguage {
  const deviceLocale = Localization.getLocales()[0]?.languageCode ?? 'en';
  if (SUPPORTED_LANGUAGES.includes(deviceLocale as SupportedLanguage)) {
    return deviceLocale as SupportedLanguage;
  }
  return 'en';
}

/**
 * Resolve the actual language to use based on user setting
 */
export function resolveLanguage(setting: LanguageSetting): SupportedLanguage {
  if (setting === 'system') {
    return getDeviceLanguage();
  }
  return setting;
}

i18n.use(initReactI18next).init({
  resources,
  lng: getDeviceLanguage(),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false, // React already escapes values
  },
  ns: ['common', 'profile', 'today', 'learn', 'activities', 'exercises', 'methods'],
  defaultNS: 'common',
});

/**
 * Change the current language
 */
export function changeLanguage(setting: LanguageSetting): void {
  const lang = resolveLanguage(setting);
  i18n.changeLanguage(lang);
}

export default i18n;
