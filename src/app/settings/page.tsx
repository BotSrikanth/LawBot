"use client";

import React, { useState, useEffect } from "react";
import { LanguageProvider, useLanguage } from "@/hooks/useLanguage";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import { Language } from "@/types";
import { autoPurge } from "@/lib/privacy";

function SettingsContent() {
    const { t, language, setLanguage } = useLanguage();
    const [darkMode, setDarkMode] = useState(false);
    const [purgeMessage, setPurgeMessage] = useState("");

    useEffect(() => {
        setDarkMode(document.documentElement.classList.contains("dark"));
    }, []);

    const toggleDark = () => {
        const next = !darkMode;
        setDarkMode(next);
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("legal_companion_dark", String(next));
    };

    const handlePurge = () => {
        autoPurge();
        setPurgeMessage(t.purgeSuccess);
        setTimeout(() => setPurgeMessage(""), 3000);
    };

    return (
        <>
            <DisclaimerBanner />
            <Navbar />

            <main className="flex-1 bg-slate-50 dark:bg-slate-950">
                <div className="max-w-2xl mx-auto px-4 py-8">
                    <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-8">
                        ⚙️ {t.settings}
                    </h1>

                    <div className="space-y-4">
                        {/* Language */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                        🌐 {t.language}
                                    </h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                        {t.chooseLanguage}
                                    </p>
                                </div>
                                <div className="flex rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                                    {(["en", "hi"] as Language[]).map((lang) => (
                                        <button
                                            key={lang}
                                            onClick={() => setLanguage(lang)}
                                            className={`px-4 py-2 text-xs font-semibold transition-colors ${language === lang
                                                ? "bg-sky-600 text-white"
                                                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                                                }`}
                                        >
                                            {lang === "en" ? "English" : "हिंदी"}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Dark Mode */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                        🌙 {t.darkMode}
                                    </h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                        {t.toggleTheme}
                                    </p>
                                </div>
                                <button
                                    onClick={toggleDark}
                                    className={`relative w-12 h-6 rounded-full transition-colors ${darkMode ? "bg-sky-600" : "bg-slate-300"
                                        }`}
                                >
                                    <div
                                        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform ${darkMode ? "translate-x-6" : "translate-x-0.5"
                                            }`}
                                    />
                                </button>
                            </div>
                        </div>

                        {/* Data Privacy */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                                🔒 {t.dataPrivacy}
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                                {t.dataPrivacyDesc}
                            </p>
                            <button
                                onClick={handlePurge}
                                className="px-4 py-2 rounded-lg text-xs font-semibold bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-950/50 transition-colors"
                            >
                                🗑️ {t.purgeSessionData}
                            </button>
                            {purgeMessage && (
                                <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                                    {purgeMessage}
                                </p>
                            )}
                        </div>

                        {/* About */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                                ℹ️ {t.aboutTitle}
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                                {t.aboutDescription}
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

export default function SettingsPage() {
    return (
        <LanguageProvider>
            <SettingsContent />
        </LanguageProvider>
    );
}
