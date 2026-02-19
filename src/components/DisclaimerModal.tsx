"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { hasConsent, setConsent } from "@/lib/privacy";

/** First-visit consent modal with checkbox */
export default function DisclaimerModal() {
    const { t } = useLanguage();
    const [show, setShow] = useState(false);
    const [checked, setChecked] = useState(false);

    useEffect(() => {
        // Show modal only if user hasn't already consented
        if (!hasConsent()) {
            setShow(true);
        }
    }, []);

    if (!show) return null;

    const handleAccept = () => {
        if (checked) {
            setConsent(true);
            setShow(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-700 animate-in fade-in zoom-in duration-300">
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-sky-100 dark:bg-sky-900/50 flex items-center justify-center text-2xl">
                        ⚖️
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                            {t.appTitle}
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            Legal Information Navigator
                        </p>
                    </div>
                </div>

                {/* Disclaimer text */}
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 mb-4">
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {t.disclaimer}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                        This application does <strong>not</strong> replace professional
                        legal counsel. It provides general legal information based on Indian
                        law to help you understand your rights and options.
                    </p>
                </div>

                {/* Privacy note */}
                <div className="bg-emerald-50 dark:bg-emerald-950/30 rounded-xl p-3 mb-5">
                    <p className="text-xs text-emerald-800 dark:text-emerald-300">
                        🔒 Your data is processed locally and auto-purged after the session.
                        No permanent storage.
                    </p>
                </div>

                {/* Consent checkbox */}
                <label className="flex items-start gap-3 cursor-pointer mb-5">
                    <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => setChecked(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                    />
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                        {t.consentMessage}
                    </span>
                </label>

                {/* Accept button */}
                <button
                    onClick={handleAccept}
                    disabled={!checked}
                    className="w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed bg-gradient-to-r from-sky-600 to-emerald-600 text-white hover:from-sky-700 hover:to-emerald-700 shadow-lg hover:shadow-xl"
                >
                    {t.accept}
                </button>
            </div>
        </div>
    );
}
