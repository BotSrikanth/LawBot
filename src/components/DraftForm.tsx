"use client";

import React, { useState } from "react";
import { DraftData, DraftType } from "@/types";
import { useLanguage } from "@/hooks/useLanguage";
import { useAnalytics } from "@/hooks/useAnalytics";
import { jsPDF } from "jspdf";
import LoadingSpinner from "./LoadingSpinner";

/** Editable draft form with PDF download */
export default function DraftForm() {
    const { t } = useLanguage();
    const { track } = useAnalytics();
    const [isLoading, setIsLoading] = useState(false);
    const [generatedText, setGeneratedText] = useState("");
    const [draftType, setDraftType] = useState<DraftType>("consumer_complaint");

    const [formData, setFormData] = useState<DraftData>({
        type: "consumer_complaint",
        complainantName: "",
        complainantAddress: "",
        respondentName: "",
        respondentAddress: "",
        subject: "",
        facts: "",
        reliefSought: "",
        date: new Date().toISOString().split("T")[0],
        additionalDetails: "",
    });

    const updateField = (field: keyof DraftData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleGenerate = async () => {
        setIsLoading(true);
        try {
            const payload = { ...formData, type: draftType };
            const res = await fetch("/api/draft", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await res.json();
            if (data.error) throw new Error(data.error);
            setGeneratedText(data.text);
            track("draft_generated", { type: draftType });
        } catch {
            setGeneratedText("Error generating draft. Please try again.");
        }
        setIsLoading(false);
    };

    const handleDownloadPdf = () => {
        if (!generatedText) return;
        const doc = new jsPDF();
        const lines = doc.splitTextToSize(generatedText, 170);
        let y = 20;
        for (const line of lines) {
            if (y > 270) {
                doc.addPage();
                y = 20;
            }
            doc.text(line, 20, y);
            y += 7;
        }
        doc.save(
            draftType === "consumer_complaint"
                ? "consumer_complaint.pdf"
                : "legal_notice.pdf"
        );
        track("pdf_downloaded", { type: draftType });
    };

    const fields: { key: keyof DraftData; label: string; multiline?: boolean }[] = [
        { key: "complainantName", label: "Your Name (Complainant)" },
        { key: "complainantAddress", label: "Your Address" },
        { key: "respondentName", label: "Opposite Party Name" },
        { key: "respondentAddress", label: "Opposite Party Address" },
        { key: "subject", label: "Subject / Title" },
        { key: "facts", label: "Facts of the Case", multiline: true },
        { key: "reliefSought", label: "Relief / Action Sought", multiline: true },
        { key: "additionalDetails", label: "Additional Details (Optional)", multiline: true },
    ];

    return (
        <div className="space-y-6">
            {/* Draft type selector */}
            <div className="flex gap-3">
                {(["consumer_complaint", "legal_notice"] as DraftType[]).map((type) => (
                    <button
                        key={type}
                        onClick={() => setDraftType(type)}
                        className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 border ${draftType === type
                                ? "bg-gradient-to-r from-sky-600 to-emerald-600 text-white border-transparent shadow-lg"
                                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700"
                            }`}
                    >
                        {type === "consumer_complaint" ? `📝 ${t.consumerComplaint}` : `📄 ${t.legalNotice}`}
                    </button>
                ))}
            </div>

            {/* Form fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fields.map(({ key, label, multiline }) => (
                    <div key={key} className={multiline ? "md:col-span-2" : ""}>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                            {label}
                        </label>
                        {multiline ? (
                            <textarea
                                value={String(formData[key] || "")}
                                onChange={(e) => updateField(key, e.target.value)}
                                rows={3}
                                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none"
                            />
                        ) : (
                            <input
                                type="text"
                                value={String(formData[key] || "")}
                                onChange={(e) => updateField(key, e.target.value)}
                                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none"
                            />
                        )}
                    </div>
                ))}
                {/* Date field */}
                <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                        Date
                    </label>
                    <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => updateField("date", e.target.value)}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none"
                    />
                </div>
            </div>

            {/* Generate button */}
            <button
                onClick={handleGenerate}
                disabled={isLoading || !formData.complainantName || !formData.facts}
                className="w-full py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all duration-200"
            >
                {isLoading ? t.generating : `Generate ${draftType === "consumer_complaint" ? t.consumerComplaint : t.legalNotice}`}
            </button>

            {isLoading && <LoadingSpinner message={t.generating} />}

            {/* Generated draft preview */}
            {generatedText && !isLoading && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                            📄 Generated Draft
                        </h3>
                        <button
                            onClick={handleDownloadPdf}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-sm"
                        >
                            📥 {t.downloadPdf}
                        </button>
                    </div>
                    <pre className="p-5 text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed font-mono bg-white dark:bg-slate-900 max-h-[500px] overflow-auto">
                        {generatedText}
                    </pre>
                </div>
            )}
        </div>
    );
}
