"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  translations,
  type AppLanguage,
  type TranslationKey,
} from "@/lib/i18n/translations";

export type Language = AppLanguage;

type TranslationParams = Record<string, string | number>;

type LanguageContextType = {
  language: Language;
  direction: "rtl" | "ltr";
  isArabic: boolean;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (key: TranslationKey, params?: TranslationParams) => string;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("ar");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem("qatem-language");

    if (savedLanguage === "ar" || savedLanguage === "tr") {
      setLanguage(savedLanguage);
    }

    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    const direction = language === "ar" ? "rtl" : "ltr";

    document.documentElement.lang = language;
    document.documentElement.dir = direction;

    localStorage.setItem("qatem-language", language);
  }, [language, ready]);

  function t(key: TranslationKey, params?: TranslationParams): string {
    let value = translations[language][key];

    if (params) {
      for (const [param, replacement] of Object.entries(params)) {
        value = value.replaceAll(`{${param}}`, String(replacement));
      }
    }

    return value;
  }

  const value: LanguageContextType = {
    language,
    direction: language === "ar" ? "rtl" : "ltr",
    isArabic: language === "ar",
    setLanguage,

    toggleLanguage: () => {
      setLanguage((current) => (current === "ar" ? "tr" : "ar"));
    },

    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
