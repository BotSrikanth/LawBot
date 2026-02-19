// ============================================================
// API Route: /api/rag — run retrieval-augmented generation
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { runRAG } from "@/lib/rag";
import { logEvent } from "@/lib/analytics";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { query, category, documentContent, documentName, language } = body as {
            query: string;
            category: string;
            documentContent?: string;
            documentName?: string;
            language?: "en" | "hi";
        };

        if (!query || typeof query !== "string" || query.trim().length === 0) {
            return NextResponse.json(
                { error: "Query is required." },
                { status: 400 }
            );
        }

        const result = await runRAG(
            query.trim(),
            category || "consumer",
            documentContent,
            documentName,
            language || "en"
        );

        // Log the RAG response event
        logEvent("rag_answered", {
            confidenceScore: result.explainability.confidenceScore,
            citationCoverage: result.explainability.citationCoverage,
            shouldRefer: result.shouldRefer,
        });

        // Log low confidence
        if (result.explainability.confidenceScore < 80) {
            logEvent("confidence_low", {
                score: result.explainability.confidenceScore,
            });
        }

        // Log referral
        if (result.shouldRefer) {
            logEvent("referral_triggered", {
                reason: result.referralReason,
            });
        }

        return NextResponse.json(result);
    } catch (error) {
        console.error("RAG API error:", error);
        return NextResponse.json(
            { error: "Internal server error during RAG processing." },
            { status: 500 }
        );
    }
}
