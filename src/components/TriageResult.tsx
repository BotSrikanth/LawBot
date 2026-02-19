"use client";

import React from "react";
import { TriageResult as TriageResultType, TriageCategory } from "@/types";
import { useLanguage } from "@/hooks/useLanguage";

/** Card displaying the triage classification result */
export default function TriageResult({ result }: { result: TriageResultType }) {
    const { t } = useLanguage();

    const categoryLabels: Record<TriageCategory, string> = {
        consumer: t.catConsumer,
        general_civil: t.catGeneralCivil,
        criminal: t.catCriminal,
        out_of_scope: t.catOutOfScope,
        labour: t.catLabour,
        property: t.catProperty,
        family: t.catFamily,
        education: t.catEducation,
        contract: t.catContract,
        corporate: t.catCorporate,
        nuisance: t.catNuisance,
    };

    const categoryColors: Record<string, string> = {
        consumer: "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
        general_civil: "bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800",
        criminal: "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800",
        out_of_scope: "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800",
        labour: "bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800",
        property: "bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800",
        family: "bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800",
        education: "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800",
        contract: "bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800",
        corporate: "bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800",
        nuisance: "bg-lime-100 dark:bg-lime-900/40 text-lime-700 dark:text-lime-300 border-lime-200 dark:border-lime-800",
    };

    const categoryIcons: Record<string, string> = {
        consumer: "🛒", general_civil: "📋", criminal: "⛔", out_of_scope: "❓",
        labour: "👷", property: "🏠", family: "👨‍👩‍👧", education: "🎓",
        contract: "📝", corporate: "🏢", nuisance: "📢",
    };

    const label = categoryLabels[result.category] || t.catOutOfScope;
    const color = categoryColors[result.category] || categoryColors.out_of_scope;
    const icon = categoryIcons[result.category] || "❓";

    return (
        <div className={`rounded-xl border p-4 ${color} transition-all duration-300`}>
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <span className="text-xl">{icon}</span>
                    <span className="text-sm font-semibold">{label}</span>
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
                        ? t.criminalReferralMsg
                        : t.lowConfidenceReferralMsg}
                </div>
            )}
        </div>
    );
}
