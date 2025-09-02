// src/hooks/useTranslation.ts
import { translations } from '../translations';
import { useLanguage } from './useLanguage';
import type { Language } from '../context/LanguageContext';

export const useTranslation = () => {
  const { language } = useLanguage();

  const t = (key: keyof typeof translations['pt']): string => {
    return translations[language as Language]?.[key] ?? translations['pt'][key] ?? key;
  };

  return { t };
};
