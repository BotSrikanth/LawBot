"use client";

import React, { useEffect, useState } from "react";
import { LanguageProvider, useLanguage } from "@/hooks/useLanguage";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import ReferralCard from "@/components/ReferralCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import { ReferralInfo } from "@/types";

function ReferralContent() {
    const { t } = useLanguage();
    const [contacts, setContacts] = useState<ReferralInfo[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filterType, setFilterType] = useState<string>("all");

    useEffect(() => {
        fetch("/api/referral")
            .then((r) => r.json())
            .then((data) => {
                setContacts(data.contacts || []);
                setIsLoading(false);
            })
            .catch(() => setIsLoading(false));
    }, []);

    const filteredContacts =
        filterType === "all"
            ? contacts
            : contacts.filter((c) => c.type === filterType);

    const types = ["all", "NALSA", "State Legal Services", "Helpline"];

    return (
        <>
            <DisclaimerBanner />
            <Navbar />

            <main className="flex-1 bg-slate-50 dark:bg-slate-950">
                <div className="max-w-4xl mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-1">
                            🏛️ {t.referral}
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Free legal aid is available to all eligible citizens through NALSA
                            and State Legal Services Authorities. Contact them for
                            professional legal assistance.
                        </p>
                    </div>

                    {/* Emergency banner */}
                    <div className="mb-6 p-5 rounded-xl bg-gradient-to-r from-sky-50 to-emerald-50 dark:from-sky-950/30 dark:to-emerald-950/30 border border-sky-200 dark:border-sky-800">
                        <div className="flex items-center gap-3">
                            <span className="text-3xl">📞</span>
                            <div>
                                <h3 className="text-base font-bold text-sky-800 dark:text-sky-300">
                                    NALSA Toll-Free Helpline
                                </h3>
                                <p className="text-2xl font-extrabold text-sky-700 dark:text-sky-400">
                                    15100
                                </p>
                                <p className="text-xs text-sky-600 dark:text-sky-500 mt-0.5">
                                    Available 24/7 for free legal information and aid
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Filter tabs */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        {types.map((type) => (
                            <button
                                key={type}
                                onClick={() => setFilterType(type)}
                                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${filterType === type
                                        ? "bg-sky-600 text-white shadow-md"
                                        : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700"
                                    }`}
                            >
                                {type === "all" ? "All" : type}
                            </button>
                        ))}
                    </div>

                    {/* Loading */}
                    {isLoading && <LoadingSpinner message="Loading contacts…" />}

                    {/* Contacts grid */}
                    {!isLoading && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {filteredContacts.map((contact, i) => (
                                <ReferralCard key={i} info={contact} />
                            ))}
                        </div>
                    )}

                    {!isLoading && filteredContacts.length === 0 && (
                        <div className="text-center py-12 text-slate-400 dark:text-slate-500">
                            No contacts found for this filter.
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </>
    );
}

export default function ReferralPage() {
    return (
        <LanguageProvider>
            <ReferralContent />
        </LanguageProvider>
    );
}
