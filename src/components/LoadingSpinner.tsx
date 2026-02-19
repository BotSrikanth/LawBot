"use client";

import React from "react";

/** Animated loading spinner with legal-themed messaging */
export default function LoadingSpinner({ message }: { message?: string }) {
    return (
        <div className="flex flex-col items-center justify-center py-12 gap-4">
            {/* Animated scales of justice spinner */}
            <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-sky-200 dark:border-sky-900" />
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-sky-600 dark:border-t-sky-400 animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center text-sky-600 dark:text-sky-400 text-xl">
                    ⚖️
                </div>
            </div>
            {message && (
                <p className="text-sm text-slate-500 dark:text-slate-400 animate-pulse">
                    {message}
                </p>
            )}
        </div>
    );
}
