
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export type Language = "ar" | "en";

interface LanguageContextType {
  lang: Language;
  isArabic: boolean;
  isEnglish: boolean;
  changeLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("ar");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("language");

    if (savedLang === "ar" || savedLang === "en") {
      setLang(savedLang);
    }

    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    localStorage.setItem("language", lang);
  }, [lang, mounted]);

  const changeLanguage = (language: Language) => {
    setLang(language);
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isArabic: lang === "ar",
        isEnglish: lang === "en",
        changeLanguage,
      }}
    >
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
