// ============================================================
// API Route: /api/triage — classify a user's legal query
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { classifyQuery } from "@/lib/triage";
import { logEvent } from "@/lib/analytics";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { query } = body as { query: string };

        if (!query || typeof query !== "string" || query.trim().length === 0) {
            return NextResponse.json(
                { error: "Query is required and must be a non-empty string." },
                { status: 400 }
            );
        }

        const result = classifyQuery(query.trim());

        // Log the classification event
        logEvent("query_classified", {
            category: result.category,
            confidence: result.confidence,
            keywords: result.keywords,
        });

        // If criminal, also log referral trigger
        if (result.category === "criminal") {
            logEvent("referral_triggered", { reason: "criminal_matter" });
        }

        return NextResponse.json(result);
    } catch (error) {
        console.error("Triage API error:", error);
        return NextResponse.json(
            { error: "Internal server error during triage." },
            { status: 500 }
        );
    }
}
