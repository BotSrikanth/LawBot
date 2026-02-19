"use client";

import React, { useState } from "react";
import { LanguageProvider, useLanguage } from "@/hooks/useLanguage";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import QueryInput, { UploadedDocument } from "@/components/QueryInput";
import TriageResult from "@/components/TriageResult";
import GuidanceSteps from "@/components/GuidanceSteps";
import ExplainabilityPane from "@/components/ExplainabilityPane";
import ReferralCard from "@/components/ReferralCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorAlert from "@/components/ErrorAlert";
import { TriageResult as TriageResultType, RAGResponse, ReferralInfo } from "@/types";

function DashboardContent() {
    const { t } = useLanguage();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [triageResult, setTriageResult] = useState<TriageResultType | null>(null);
    const [ragResponse, setRagResponse] = useState<RAGResponse | null>(null);
    const [referrals, setReferrals] = useState<ReferralInfo[]>([]);
    const [currentQuery, setCurrentQuery] = useState("");
    const [currentDoc, setCurrentDoc] = useState<UploadedDocument | null>(null);

    const handleSubmit = async (query: string, document?: UploadedDocument) => {
        setIsLoading(true);
        setError(null);
        setTriageResult(null);
        setRagResponse(null);
        setReferrals([]);
        setCurrentQuery(query);
        setCurrentDoc(document || null);

        // Combine query with document content for richer analysis
        const fullQuery = document
            ? `${query}\n\n[Uploaded Document: ${document.name}]\n${document.content}`
            : query;

        try {
            // Step 1: Triage
            const triageRes = await fetch("/api/triage", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ query: fullQuery }),
            });
            const triage: TriageResultType = await triageRes.json();
            if (!triageRes.ok) throw new Error("Triage failed");
            setTriageResult(triage);

            // Step 2: RAG (skip if criminal)
            if (triage.category !== "criminal") {
                const ragRes = await fetch("/api/rag", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        query,
                        category: triage.category,
                        documentContent: document?.content,
                        documentName: document?.name,
                    }),
                });
                const rag: RAGResponse = await ragRes.json();
                if (!ragRes.ok) throw new Error("RAG failed");
                setRagResponse(rag);
            }

            // Step 3: Get referrals if needed
            if (triage.shouldRefer || triage.category === "criminal") {
                const refRes = await fetch("/api/referral");
                const refData = await refRes.json();
                setReferrals(refData.contacts || []);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "An unexpected error occurred.");
        }
        setIsLoading(false);
    };

    const handleReset = () => {
        setTriageResult(null);
        setRagResponse(null);
        setReferrals([]);
        setError(null);
        setCurrentQuery("");
        setCurrentDoc(null);
    };

    return (
        <>
            <DisclaimerBanner />
            <Navbar />

            <main className="flex-1 bg-slate-50 dark:bg-slate-950">
                <div className="max-w-4xl mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-1">
                            {t.dashboard}
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Describe your legal issue and get AI-powered guidance with cited Indian law provisions.
                        </p>
                    </div>

                    {/* Query Input */}
                    <QueryInput onSubmit={handleSubmit} isLoading={isLoading} />

                    {/* Loading */}
                    {isLoading && (
                        <div className="mt-8">
                            <LoadingSpinner message={t.generating} />
                        </div>
                    )}

                    {/* Error */}
                    {error && (
                        <ErrorAlert
                            message={error}
                            onRetry={() => currentQuery && handleSubmit(currentQuery, currentDoc || undefined)}
                        />
                    )}

                    {/* Results */}
                    {!isLoading && triageResult && (
                        <div className="mt-8 space-y-6 animate-fade-in">
                            {/* Triage card */}
                            <TriageResult result={triageResult} />

                            {/* Criminal refusal */}
                            {triageResult.category === "criminal" && (
                                <div className="rounded-xl border-2 border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/30 p-6">
                                    <h3 className="text-lg font-bold text-red-800 dark:text-red-300 mb-2">
                                        ⛔ Criminal Matter Detected
                                    </h3>
                                    <p className="text-sm text-red-700 dark:text-red-400 mb-4">
                                        We cannot provide guidance on criminal matters. Criminal law
                                        requires professional legal representation. Please contact a
                                        lawyer or your nearest Legal Aid office immediately.
                                    </p>
                                </div>
                            )}

                            {/* RAG Answer */}
                            {ragResponse && (
                                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6">
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                        <span className="text-lg">💡</span> Legal Information
                                    </h3>
                                    <div className="prose prose-sm dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                                        {ragResponse.answer}
                                    </div>

                                    {/* Referral warning */}
                                    {ragResponse.shouldRefer && ragResponse.referralReason && (
                                        <div className="mt-4 px-4 py-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                                            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                                                ⚠️ {ragResponse.referralReason}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Guidance Steps */}
                            {ragResponse?.proceduralSteps && ragResponse.proceduralSteps.length > 0 && (
                                <GuidanceSteps steps={ragResponse.proceduralSteps} />
                            )}

                            {/* Explainability */}
                            {ragResponse?.explainability && (
                                <ExplainabilityPane data={ragResponse.explainability} />
                            )}

                            {/* Referrals */}
                            {referrals.length > 0 && (
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                        <span className="text-lg">🏛️</span> {t.referral}
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {referrals.slice(0, 4).map((ref, i) => (
                                            <ReferralCard key={i} info={ref} />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* New query button */}
                            <button
                                onClick={handleReset}
                                className="w-full py-3 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700 transition-colors"
                            >
                                ← Ask Another Question
                            </button>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </>
    );
}

export default function DashboardPage() {
    return (
        <LanguageProvider>
            <DashboardContent />
        </LanguageProvider>
    );
}
