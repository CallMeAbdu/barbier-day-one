"use client";

import { useEffect, useMemo, useState } from "react";

import type { LanguageCode } from "./types";

const LANGUAGE_STORAGE_KEY = "barbier-day-one-language";

function isLanguageCode(value: string | null): value is LanguageCode {
  return value === "EN" || value === "FR";
}

export function usePersistentLanguage(defaultLanguage: LanguageCode = "EN") {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    if (typeof window === "undefined") {
      return defaultLanguage;
    }

    const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isLanguageCode(storedLanguage) ? storedLanguage : defaultLanguage;
  });

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }, [language]);

  const nextLanguage = useMemo<LanguageCode>(
    () => (language === "EN" ? "FR" : "EN"),
    [language],
  );

  const toggleLanguage = () => {
    setLanguage((currentLanguage) => (currentLanguage === "EN" ? "FR" : "EN"));
  };

  return { language, nextLanguage, toggleLanguage };
}
