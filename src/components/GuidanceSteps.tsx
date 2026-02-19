"use client";

import React from "react";
import { useLanguage } from "@/hooks/useLanguage";

/** Step-by-step procedural guidance — vertical timeline UI */
export default function GuidanceSteps({ steps }: { steps: string[] }) {
    const { t } = useLanguage();

    return (
        <div className="mt-6">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="text-lg">📋</span>
                {t.steps}
            </h3>

            {/* Timeline container */}
            <div className="relative pl-8">
                {/* Vertical line */}
                <div className="absolute left-[15px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-500 via-sky-400 to-sky-300 dark:from-sky-400 dark:via-sky-600 dark:to-sky-800 rounded-full" />

                <div className="space-y-5">
                    {steps.map((step, index) => {
                        const colonIndex = step.indexOf(":");
                        const stepLabel = colonIndex > -1 ? step.substring(0, colonIndex) : `Step ${index + 1}`;
                        const stepText = colonIndex > -1 ? step.substring(colonIndex + 1).trim() : step;
                        const isLast = index === steps.length - 1;

                        return (
                            <div key={index} className="relative flex gap-4">
                                {/* Timeline dot */}
                                <div className="absolute -left-8 top-1 flex items-center justify-center">
                                    <div className={`w-[30px] h-[30px] rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all
                                        ${isLast
                                            ? "bg-green-500 border-green-400 text-white shadow-lg shadow-green-500/30"
                                            : "bg-sky-500 border-sky-400 text-white shadow-lg shadow-sky-500/20"
                                        }`}
                                    >
                                        {isLast ? "✓" : index + 1}
                                    </div>
                                </div>

                                {/* Content card */}
                                <div className={`flex-1 rounded-xl border p-4 transition-all hover:shadow-md
                                    ${isLast
                                        ? "border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-950/20"
                                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50"
                                    }`}
                                >
                                    <p className="text-xs font-semibold text-sky-600 dark:text-sky-400 mb-1 uppercase tracking-wide">
                                        {stepLabel}
                                    </p>
                                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                        {stepText}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
