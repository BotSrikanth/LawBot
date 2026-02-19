"use client";

import React from "react";
import { TriageResult as TriageResultType } from "@/types";
import { useLanguage } from "@/hooks/useLanguage";

/** Card displaying the triage classification result */
export default function TriageResult({ result }: { result: TriageResultType }) {
    const { t } = useLanguage();

    const categoryConfig: Record<string, { label: string; color: string; icon: string }> = {
        consumer: {
            label: "Consumer Law",
            color: "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
            icon: "🛒",
        },
        civil: {
            label: "Civil Law",
            color: "bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800",
            icon: "📋",
        },
        criminal: {
            label: "Criminal Law — Referral Required",
            color: "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800",
            icon: "⛔",
        },
        out_of_scope: {
            label: "Out of Scope",
            color: "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800",
            icon: "❓",
        },
    };

    const config = categoryConfig[result.category] || categoryConfig.out_of_scope;

    return (
        <div className={`rounded-xl border p-4 ${config.color} transition-all duration-300`}>
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <span className="text-xl">{config.icon}</span>
                    <span className="text-sm font-semibold">{config.label}</span>
                </div>
                {/* Confidence badge */}
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/50 dark:bg-black/20 text-xs font-semibold">
                    <span>{t.confidence}:</span>
                    <span className={result.confidence >= 80 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}>
                        {result.confidence}%
                    </span>
                </div>
            </div>

            {result.keywords.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                    {result.keywords.map((kw, i) => (
                        <span
                            key={i}
                            className="px-2 py-0.5 text-[11px] rounded-full bg-white/60 dark:bg-black/20 font-medium"
                        >
                            {kw}
                        </span>
                    ))}
                </div>
            )}

            {result.shouldRefer && (
                <div className="mt-3 pt-3 border-t border-current/10 text-xs font-medium">
                    ⚠️ {result.category === "criminal"
                        ? "Criminal matters require professional legal representation. Please contact a lawyer."
                        : "Confidence below threshold — legal professional referral recommended."}
                </div>
            )}
        </div>
    );
}
