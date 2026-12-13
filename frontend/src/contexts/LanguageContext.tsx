"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";

export type Lang = "en" | "hi";

const STORAGE_KEY = "jv-lang";

interface LanguageContextValue {
    lang: Lang;
    setLang: (lang: Lang) => void;
    /** Pick the English or Hindi text for the current language. */
    tr: (en: string, hi: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
    lang: "en",
    setLang: () => { },
    tr: (en) => en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLangState] = useState<Lang>("en");

    // Restore the saved choice after the first render so server and client HTML match
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === "hi" || saved === "en") setLangState(saved);
        } catch {
            // Storage can be blocked. English stays.
        }
    }, []);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const setLang = useCallback((next: Lang) => {
        setLangState(next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // Ignore storage errors
        }
    }, []);

    const value = useMemo<LanguageContextValue>(
        () => ({ lang, setLang, tr: (en, hi) => (lang === "hi" ? hi : en) }),
        [lang, setLang]
    );

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);
