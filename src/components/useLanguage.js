import { useState, useEffect, useCallback } from "react";

export const LANG_STORAGE_KEY = "the8thfloor_lang";

export function readStoredLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "th" || saved === "en") return saved;
  } catch {
    // ignore storage errors
  }
  return "th";
}

export function useLanguage() {
  const [lang, setLangState] = useState(() => readStoredLang());

  useEffect(() => {
    const handleSync = (e) => {
      const next = e?.detail || readStoredLang();
      if (next === "th" || next === "en") {
        setLangState(next);
      }
    };
    window.addEventListener("the8thfloor_lang_updated", handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener("the8thfloor_lang_updated", handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  const setLang = useCallback((nextLang) => {
    if (nextLang !== "th" && nextLang !== "en") return;
    setLangState(nextLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(
      new CustomEvent("the8thfloor_lang_updated", { detail: nextLang })
    );
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "th" ? "en" : "th");
  }, [lang, setLang]);

  return { lang, setLang, toggleLang, isEn: lang === "en" };
}