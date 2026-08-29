"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { detectDefaultLanguage, translate } from "@/lib/i18n";

const LANG_KEY = "reflex.lang";

const LanguageContext = createContext({
  lang: "en",
  setLang: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let initial = null;
    try {
      initial = window.localStorage.getItem(LANG_KEY);
    } catch {
      initial = null;
    }
    setLangState(initial === "en" || initial === "id" ? initial : detectDefaultLanguage());
    setReady(true);
  }, []);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore storage failures, language just won't persist
    }
  }, []);

  const t = useCallback((key, vars) => translate(lang, key, vars), [lang]);

  // Avoid a flash of the wrong language before locale detection resolves,
  // without blocking on it — content renders immediately once ready.
  if (!ready) return null;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
