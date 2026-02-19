"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";

/** Footer with disclaimer, NALSA link, and SDG 16 badge */
export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 mt-auto">
            <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand column */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center text-white text-sm font-bold">
                                ⚖
                            </div>
                            <span className="text-base font-bold text-slate-900 dark:text-white">
                                {t.appTitle}
                            </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                            Supporting UN Sustainable Development Goal 16: Peace, Justice & Strong Institutions.
                            Improving access to justice through AI-powered legal information.
                        </p>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                            Quick Links
                        </h3>
                        <div className="space-y-2">
                            <Link href="/dashboard" className="block text-xs text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                                {t.dashboard}
                            </Link>
                            <Link href="/draft" className="block text-xs text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                                {t.draftGenerator}
                            </Link>
                            <Link href="/referral" className="block text-xs text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                                {t.referral}
                            </Link>
                        </div>
                    </div>

                    {/* SDG 16 badge */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                            SDG Goal 16
                        </h3>
                        <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-sky-50 to-emerald-50 dark:from-sky-950/30 dark:to-emerald-950/30 border border-sky-200 dark:border-sky-800">
                            <span className="text-2xl">🕊️</span>
                            <div>
                                <p className="text-xs font-semibold text-sky-800 dark:text-sky-300">
                                    Peace, Justice & Strong Institutions
                                </p>
                                <p className="text-[10px] text-emerald-700 dark:text-emerald-400">
                                    Promote access to justice for all
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-2">
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">
                        © {new Date().getFullYear()} {t.appTitle}. For informational purposes only.
                    </p>
                    <a
                        href="https://nalsa.gov.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-sky-600 dark:text-sky-400 hover:underline"
                    >
                        NALSA — Free Legal Aid →
                    </a>
                </div>
            </div>
        </footer>
    );
}
