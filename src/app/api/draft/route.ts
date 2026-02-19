// ============================================================
// API Route: /api/draft — generate a legal draft
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { generateDraft } from "@/lib/draft";
import { logEvent } from "@/lib/analytics";
import { DraftData } from "@/types";

export async function POST(request: NextRequest) {
    try {
        const body = (await request.json()) as DraftData;

        // Validate required fields
        const required: (keyof DraftData)[] = [
            "type",
            "complainantName",
            "complainantAddress",
            "respondentName",
            "respondentAddress",
            "subject",
            "facts",
            "reliefSought",
            "date",
        ];

        for (const field of required) {
            if (!body[field] || String(body[field]).trim().length === 0) {
                return NextResponse.json(
                    { error: `Field '${field}' is required.` },
                    { status: 400 }
                );
            }
        }

        const result = generateDraft(body);

        // Log draft generation
        logEvent("draft_generated", { type: body.type });

        return NextResponse.json(result);
    } catch (error) {
        console.error("Draft API error:", error);
        return NextResponse.json(
            { error: "Internal server error during draft generation." },
            { status: 500 }
        );
    }
}
