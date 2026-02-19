"use client";

import React from "react";
import { useLanguage } from "@/hooks/useLanguage";

/** Error alert card with retry action */
export default function ErrorAlert({
    message,
    onRetry,
}: {
    message: string;
    onRetry?: () => void;
}) {
    const { t } = useLanguage();

    return (
        <div className="rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/40 p-5 my-4">
            <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">⚠️</span>
                <div className="flex-1">
                    <h3 className="text-sm font-semibold text-red-800 dark:text-red-300 mb-1">
                        {t.somethingWentWrong}
                    </h3>
                    <p className="text-sm text-red-700 dark:text-red-400">{message}</p>
                    {onRetry && (
                        <button
                            onClick={onRetry}
                            className="mt-3 px-4 py-1.5 text-xs font-medium rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
                        >
                            {t.tryAgain}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
