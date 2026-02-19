"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { useVoiceInput } from "@/hooks/useVoiceInput";
import { useAnalytics } from "@/hooks/useAnalytics";

/** Metadata about an uploaded document */
export interface UploadedDocument {
    name: string;
    size: number;
    type: string;
    content: string; // extracted text content
}

interface QueryInputProps {
    onSubmit: (query: string, document?: UploadedDocument) => void;
    isLoading?: boolean;
}

/** Accepted file types for document upload */
const ACCEPTED_TYPES = ".pdf,.txt,.doc,.docx,.rtf,.csv,.json,.md";
const MAX_FILE_SIZE_MB = 5;

/** Max characters to send to RAG (prevents token overflow) */
const MAX_EXTRACT_CHARS = 10000;

/** Cap extracted text to MAX_EXTRACT_CHARS */
function capText(text: string): string {
    return text.length > MAX_EXTRACT_CHARS ? text.substring(0, MAX_EXTRACT_CHARS) : text;
}

/** Strip RTF control words and return plain text */
function stripRTF(rtf: string): string {
    // Remove header/font/color tables
    let text = rtf.replace(/\{\\fonttbl[^}]*\}/gi, "");
    text = text.replace(/\{\\colortbl[^}]*\}/gi, "");
    text = text.replace(/\{\\stylesheet[^}]*\}/gi, "");
    // Remove all \keyword sequences (with optional numeric arg)
    text = text.replace(/\\[a-z]+(-?\d+)?\s?/gi, " ");
    // Remove braces
    text = text.replace(/[{}]/g, "");
    // Normalise whitespace
    text = text.replace(/\s{2,}/g, " ").trim();
    return text;
}

/** Extract text from a File object — proper parsers for every format */
async function extractFileText(file: File): Promise<string> {
    const name = file.name.toLowerCase();

    // ── Plain text formats (.txt, .md, .csv) ────────────────
    if (
        file.type.startsWith("text/") ||
        name.endsWith(".txt") ||
        name.endsWith(".md") ||
        name.endsWith(".csv")
    ) {
        const text = await file.text();
        return capText(text);
    }

    // ── JSON — extract values as readable text ──────────────
    if (name.endsWith(".json")) {
        try {
            const raw = await file.text();
            const parsed = JSON.parse(raw);
            // Flatten to readable key-value pairs
            const lines: string[] = [];
            function flatten(obj: unknown, prefix = "") {
                if (obj && typeof obj === "object" && !Array.isArray(obj)) {
                    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
                        flatten(v, prefix ? `${prefix}.${k}` : k);
                    }
                } else if (Array.isArray(obj)) {
                    obj.forEach((item, i) => flatten(item, `${prefix}[${i}]`));
                } else {
                    lines.push(`${prefix}: ${String(obj)}`);
                }
            }
            flatten(parsed);
            return capText(lines.join("\n"));
        } catch {
            // Fall back to raw text if JSON is malformed
            return capText(await file.text());
        }
    }

    // ── RTF — strip control words ───────────────────────────
    if (name.endsWith(".rtf")) {
        const raw = await file.text();
        const text = stripRTF(raw);
        return capText(text) || "[Could not extract text from this RTF file. Please paste the content manually.]";
    }

    // ── PDF — pdf.js proper extraction ──────────────────────
    if (file.type === "application/pdf" || name.endsWith(".pdf")) {
        try {
            const pdfjsLib = await import("pdfjs-dist");
            pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

            const buffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;

            const pageTexts: string[] = [];
            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const content = await page.getTextContent();
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const pageText = content.items
                    .filter((item: any) => "str" in item)
                    .map((item: any) => item.str as string)
                    .join(" ");
                if (pageText.trim()) {
                    pageTexts.push(pageText.trim());
                }
            }

            const fullText = pageTexts.join("\n\n");
            return capText(fullText) || "[Could not extract text from this PDF. Please paste the content manually.]";
        } catch (err) {
            console.error("[PDF] Extraction failed:", err);
            return "[Could not extract text from this PDF. Please paste the content manually.]";
        }
    }

    // ── DOCX / DOC — mammoth extraction ─────────────────────
    if (name.endsWith(".docx") || name.endsWith(".doc")) {
        try {
            const mammoth = await import("mammoth");
            const buffer = await file.arrayBuffer();
            const result = await mammoth.extractRawText({ arrayBuffer: buffer });
            const text = result.value.trim();
            return capText(text) || "[Could not extract text from this Word document. Please paste the content manually.]";
        } catch (err) {
            console.error("[DOCX] Extraction failed:", err);
            return "[Could not extract text from this Word document. Please paste the content manually.]";
        }
    }

    // ── Fallback — try reading as plain text ────────────────
    try {
        const text = await file.text();
        return capText(text);
    } catch {
        return "[Could not extract text from this file. Please paste the content manually.]";
    }
}

/** Text + voice + document upload query input */
export default function QueryInput({ onSubmit, isLoading }: QueryInputProps) {
    const { t, language } = useLanguage();
    const { track } = useAnalytics();
    const {
        isListening,
        transcript,
        isSupported,
        startListening,
        stopListening,
    } = useVoiceInput();
    const [query, setQuery] = useState("");
    const [uploadedDoc, setUploadedDoc] = useState<UploadedDocument | null>(null);
    const [uploadError, setUploadError] = useState<string | null>(null);
    const [isExtracting, setIsExtracting] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Update text field when voice transcript changes
    useEffect(() => {
        if (transcript) {
            setQuery(transcript);
        }
    }, [transcript]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim() && !isLoading) {
            onSubmit(query.trim(), uploadedDoc || undefined);
        }
    };

    const handleVoice = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening(language);
            track("voice_input_used");
        }
    };

    /** Handle file selection */
    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploadError(null);

        // Validate size
        if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
            setUploadError(`File too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.`);
            return;
        }

        setIsExtracting(true);
        try {
            const content = await extractFileText(file);
            if (!content.trim()) {
                setUploadError("Could not extract text from this file. Please try a text-based format.");
                setIsExtracting(false);
                return;
            }
            setUploadedDoc({
                name: file.name,
                size: file.size,
                type: file.type || "unknown",
                content: content.substring(0, 10000), // Cap at 10k chars for the mock RAG
            });
        } catch {
            setUploadError("Failed to read the file. Please try again.");
        }
        setIsExtracting(false);
    };

    /** Remove uploaded document */
    const removeDocument = () => {
        setUploadedDoc(null);
        setUploadError(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    /** Format file size for display */
    const formatSize = (bytes: number) => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    return (
        <form onSubmit={handleSubmit} className="w-full">
            <div className="relative bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                {/* Text area */}
                <textarea
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.askQuestion}
                    rows={3}
                    disabled={isLoading}
                    className="w-full px-5 pt-4 pb-2 text-sm text-slate-900 dark:text-white bg-transparent resize-none focus:outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500 disabled:opacity-50"
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSubmit(e);
                        }
                    }}
                />

                {/* Uploaded document preview */}
                {uploadedDoc && (
                    <div className="mx-4 mb-2 flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800">
                        <span className="text-base flex-shrink-0">📄</span>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-sky-800 dark:text-sky-300 truncate">
                                {uploadedDoc.name}
                            </p>
                            <p className="text-[10px] text-sky-600 dark:text-sky-500">
                                {formatSize(uploadedDoc.size)} · {uploadedDoc.content.length.toLocaleString()} characters extracted
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={removeDocument}
                            className="flex-shrink-0 p-1 rounded-md hover:bg-sky-100 dark:hover:bg-sky-900/50 text-sky-500 transition-colors text-xs"
                            title="Remove document"
                        >
                            ✕
                        </button>
                    </div>
                )}

                {/* Upload error */}
                {uploadError && (
                    <div className="mx-4 mb-2 px-3 py-2 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
                        <p className="text-xs text-red-700 dark:text-red-400">{uploadError}</p>
                    </div>
                )}

                {/* Extracting indicator */}
                {isExtracting && (
                    <div className="mx-4 mb-2 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-700">
                        <p className="text-xs text-slate-500 dark:text-slate-400 animate-pulse">
                            📑 Extracting text from document…
                        </p>
                    </div>
                )}

                {/* Bottom toolbar */}
                <div className="flex items-center justify-between px-4 pb-3">
                    {/* Left controls: voice + upload */}
                    <div className="flex items-center gap-2">
                        {/* Voice button */}
                        {isSupported && (
                            <button
                                type="button"
                                onClick={handleVoice}
                                disabled={isLoading}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${isListening
                                    ? "bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 animate-pulse"
                                    : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
                                    }`}
                            >
                                <span className="text-base">{isListening ? "🔴" : "🎤"}</span>
                                {isListening ? t.listening : t.voiceInput}
                            </button>
                        )}

                        {/* Upload button */}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept={ACCEPTED_TYPES}
                            onChange={handleFileChange}
                            className="hidden"
                            id="doc-upload"
                        />
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isLoading || isExtracting}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-40 transition-all duration-200"
                            title="Upload a legal document"
                        >
                            <span className="text-base">📎</span>
                            <span className="hidden sm:inline">
                                {uploadedDoc ? "Replace" : "Upload Doc"}
                            </span>
                        </button>

                        {isListening && (
                            <span className="text-[11px] text-slate-400">Speak now…</span>
                        )}
                    </div>

                    {/* Submit button */}
                    <button
                        type="submit"
                        disabled={!query.trim() || isLoading}
                        className="px-5 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all duration-200"
                    >
                        {isLoading ? t.generating : t.submit}
                    </button>
                </div>
            </div>

            {/* Helper text */}
            <p className="mt-2 text-[11px] text-slate-400 dark:text-slate-500 px-1">
                💡 You can upload legal documents (PDF, TXT, DOC — max {MAX_FILE_SIZE_MB}MB) for AI-powered analysis alongside your query.
            </p>
        </form>
    );
}
