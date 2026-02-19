// ============================================================
// useLanguage — React context + hook for multilingual toggle
// ============================================================

"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { Language, Translations } from "@/types";
import { translations } from "@/lib/translations";

interface LanguageContextType {
    language: Language;
    t: Translations;
    setLanguage: (lang: Language) => void;
    toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
    language: "en",
    t: translations.en,
    setLanguage: () => { },
    toggleLanguage: () => { },
});

/** Provider component — wrap around the app */
export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguageState] = useState<Language>("en");

    // Load saved preference from localStorage
    useEffect(() => {
        const saved = localStorage.getItem("legal_companion_lang") as Language | null;
        if (saved && (saved === "en" || saved === "hi")) {
            setLanguageState(saved);
        }
    }, []);

    const setLanguage = useCallback((lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem("legal_companion_lang", lang);
    }, []);

    const toggleLanguage = useCallback(() => {
        setLanguage(language === "en" ? "hi" : "en");
    }, [language, setLanguage]);

    return React.createElement(
        LanguageContext.Provider,
        {
            value: {
                language,
                t: translations[language],
                setLanguage,
                toggleLanguage,
            },
        },
        children
    );
}

/** Hook to access language context */
export function useLanguage(): LanguageContextType {
    return useContext(LanguageContext);
}
