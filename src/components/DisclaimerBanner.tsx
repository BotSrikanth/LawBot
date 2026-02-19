"use client";

import React from "react";
import { useLanguage } from "@/hooks/useLanguage";

/** Persistent disclaimer banner at the top of every page */
export default function DisclaimerBanner() {
    const { t } = useLanguage();

    return (
        <div className="w-full bg-amber-50 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-800 px-4 py-2">
            <p className="text-xs text-center text-amber-800 dark:text-amber-300 font-medium max-w-5xl mx-auto">
                {t.disclaimer}
            </p>
        </div>
    );
}
