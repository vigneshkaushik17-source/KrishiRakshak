import React, { createContext, useContext, useState } from 'react';
import {
  Language,
  TRANSLATIONS,
  WEATHER_CONDITIONS,
  CROP_NAMES,
  ACTIVITY_TYPES,
  STATE_NAMES
} from '../locales';

export type { Language };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  translateWeatherCondition: (condition: string) => string;
  translateCropName: (crop: string) => string;
  translateActivityType: (type: string) => string;
  translateStateName: (state: string) => string;
  translateToxicity: (band: string, showDetails?: boolean) => string;
  translateSprayingStatus: (status: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
  translateWeatherCondition: (c: string) => c,
  translateCropName: (c: string) => c,
  translateActivityType: (t: string) => t,
  translateStateName: (s: string) => s,
  translateToxicity: (b: string) => b,
  translateSprayingStatus: (s: string) => s
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('krishi_lang') as Language;
    return saved === 'kn' || saved === 'hi' ? saved : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('krishi_lang', lang);
  };

  const t = (key: string, params?: Record<string, string | number>): string => {
    const dict = TRANSLATIONS[language] || TRANSLATIONS.en;
    let text = dict[key] || TRANSLATIONS.en[key] || key;

    if (params) {
      Object.entries(params).forEach(([paramKey, paramVal]) => {
        text = text.replace(new RegExp(`{${paramKey}}`, 'g'), String(paramVal));
      });
    }

    return text;
  };

  const translateWeatherCondition = (condition: string): string => {
    if (!condition) return '';
    const map = WEATHER_CONDITIONS[language] || WEATHER_CONDITIONS.en;
    return map[condition] || condition;
  };

  const translateCropName = (crop: string): string => {
    if (!crop) return '';
    const map = CROP_NAMES[language] || CROP_NAMES.en;
    // Check direct match or case-insensitive match
    for (const [k, v] of Object.entries(map)) {
      if (crop.toLowerCase().includes(k.toLowerCase())) {
        return v;
      }
    }
    return crop;
  };

  const translateActivityType = (type: string): string => {
    if (!type) return '';
    const map = ACTIVITY_TYPES[language] || ACTIVITY_TYPES.en;
    return map[type] || type;
  };

  const translateStateName = (state: string): string => {
    if (!state) return '';
    const map = STATE_NAMES[language] || STATE_NAMES.en;
    return map[state] || state;
  };

  const translateToxicity = (band: string, showDetails = false): string => {
    const b = (band || '').toLowerCase();
    if (b.includes('green')) {
      return showDetails ? t('tox_green_label') : `${t('tox_green')} ${t('tox_triangle_suffix')}`;
    }
    if (b.includes('blue')) {
      return showDetails ? t('tox_blue_label') : `${t('tox_blue')} ${t('tox_triangle_suffix')}`;
    }
    if (b.includes('yellow')) {
      return showDetails ? t('tox_yellow_label') : `${t('tox_yellow')} ${t('tox_triangle_suffix')}`;
    }
    if (b.includes('red')) {
      return showDetails ? t('tox_red_label') : `${t('tox_red')} ${t('tox_triangle_suffix')}`;
    }
    return band;
  };

  const translateSprayingStatus = (status: string): string => {
    const s = (status || '').toLowerCase();
    if (s.includes('moderat') || s.includes('caution')) {
      return t('spraying_caution');
    }
    if (s.includes('unsuitable') || s.includes('danger') || s.includes('not recommended')) {
      return t('spraying_unsuitable');
    }
    return t('spraying_optimal');
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        translateWeatherCondition,
        translateCropName,
        translateActivityType,
        translateStateName,
        translateToxicity,
        translateSprayingStatus
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
