"use client";

import React from "react";
import { LanguageProvider, useLanguage } from "@/hooks/useLanguage";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import DraftForm from "@/components/DraftForm";

function DraftContent() {
    const { t } = useLanguage();

    return (
        <>
            <DisclaimerBanner />
            <Navbar />

            <main className="flex-1 bg-slate-50 dark:bg-slate-950">
                <div className="max-w-4xl mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-1">
                            📝 {t.draftGenerator}
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Generate structured consumer complaints or legal notices. Fill in the
                            details below and download a ready-to-use PDF document.
                        </p>
                    </div>

                    {/* Important notice */}
                    <div className="mb-6 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                        <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                            <strong>⚠️ Important:</strong> These templates are for informational purposes
                            only. They serve as a starting point and should be reviewed by a legal
                            professional before submission to any authority. Modify the content as per
                            your specific case requirements.
                        </p>
                    </div>

                    {/* Draft Form */}
                    <DraftForm />
                </div>
            </main>

            <Footer />
        </>
    );
}

export default function DraftPage() {
    return (
        <LanguageProvider>
            <DraftContent />
        </LanguageProvider>
    );
}
