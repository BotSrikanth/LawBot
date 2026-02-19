"use client";

import React from "react";
import { ReferralInfo } from "@/types";

/** Card displaying a single legal aid / referral contact */
export default function ReferralCard({ info }: { info: ReferralInfo }) {
    const typeConfig: Record<string, { bg: string; icon: string }> = {
        NALSA: {
            bg: "bg-gradient-to-br from-sky-50 to-emerald-50 dark:from-sky-950/30 dark:to-emerald-950/30 border-sky-200 dark:border-sky-800",
            icon: "🏛️",
        },
        "State Legal Services": {
            bg: "bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700",
            icon: "📍",
        },
        "District Legal Services": {
            bg: "bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700",
            icon: "📍",
        },
        Helpline: {
            bg: "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800",
            icon: "📞",
        },
    };

    const config = typeConfig[info.type] || typeConfig["State Legal Services"];

    return (
        <div
            className={`rounded-xl border p-4 ${config.bg} hover:shadow-md transition-shadow duration-200`}
        >
            <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">{config.icon}</span>
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 leading-snug">
                        {info.name}
                    </h3>
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 mb-2">
                        {info.type}
                    </span>

                    <div className="space-y-1">
                        {info.phone && (
                            <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                                <span>📱</span>
                                <a
                                    href={`tel:${info.phone}`}
                                    className="text-sky-600 dark:text-sky-400 hover:underline font-medium"
                                >
                                    {info.phone}
                                </a>
                            </p>
                        )}
                        {info.email && (
                            <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                                <span>✉️</span>
                                <a
                                    href={`mailto:${info.email}`}
                                    className="text-sky-600 dark:text-sky-400 hover:underline"
                                >
                                    {info.email}
                                </a>
                            </p>
                        )}
                        {info.website && (
                            <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                                <span>🌐</span>
                                <a
                                    href={info.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sky-600 dark:text-sky-400 hover:underline truncate"
                                >
                                    {info.website}
                                </a>
                            </p>
                        )}
                        {info.address && (
                            <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                                <span>📍</span>
                                <span>{info.address}</span>
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
