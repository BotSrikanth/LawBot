"use client";

import React from "react";
import { Explainability } from "@/types";
import { useLanguage } from "@/hooks/useLanguage";

/** Pane showing how the answer was generated — citations, rationale, scores */
export default function ExplainabilityPane({
    data,
}: {
    data: Explainability;
}) {
    const { t } = useLanguage();

    const confidenceColor =
        data.confidenceScore >= 80
            ? "text-emerald-600 dark:text-emerald-400"
            : data.confidenceScore >= 60
                ? "text-amber-600 dark:text-amber-400"
                : "text-red-600 dark:text-red-400";

    const coverageColor =
        data.citationCoverage >= 80
            ? "text-emerald-600 dark:text-emerald-400"
            : "text-amber-600 dark:text-amber-400";

    return (
        <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/30 overflow-hidden">
            {/* Header */}
            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="text-lg">🔍</span>
                    How this answer was generated
                </h3>
            </div>

            <div className="p-5 space-y-4">
                {/* Score badges */}
                <div className="flex flex-wrap gap-3">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                        <span className="text-xs text-slate-500">{t.confidence}:</span>
                        <span className={`text-sm font-bold ${confidenceColor}`}>
                            {data.confidenceScore}%
                        </span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                        <span className="text-xs text-slate-500">Citation Coverage:</span>
                        <span className={`text-sm font-bold ${coverageColor}`}>
                            {data.citationCoverage}%
                        </span>
                    </div>
                </div>

                {/* Rationale */}
                <div>
                    <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                        Rationale
                    </h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {data.rationale}
                    </p>
                </div>

                {/* Citations */}
                {data.citations.length > 0 && (
                    <div>
                        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                            Legal References
                        </h4>
                        <div className="space-y-2">
                            {data.citations.map((c, i) => (
                                <div
                                    key={i}
                                    className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3"
                                >
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                        <span className="text-xs font-bold text-sky-700 dark:text-sky-400">
                                            {c.act}
                                        </span>
                                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300 flex-shrink-0">
                                            {c.section}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-600 dark:text-slate-400">
                                        {c.summary}
                                    </p>
                                    {c.caseLaw && (
                                        <p className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-1.5 font-medium">
                                            📌 {c.caseLaw}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
