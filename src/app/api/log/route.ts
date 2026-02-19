// ============================================================
// API Route: /api/log — log analytics events
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { logEvent, getEvents, getAnalyticsSummary } from "@/lib/analytics";
import { AnalyticsEventType } from "@/types";

/** POST — log a new event */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { type, metadata } = body as {
            type: AnalyticsEventType;
            metadata?: Record<string, unknown>;
        };

        if (!type) {
            return NextResponse.json(
                { error: "Event type is required." },
                { status: 400 }
            );
        }

        const event = logEvent(type, metadata || {});
        return NextResponse.json({ success: true, event });
    } catch (error) {
        console.error("Log API error:", error);
        return NextResponse.json(
            { error: "Internal server error during logging." },
            { status: 500 }
        );
    }
}

/** GET — retrieve events and summary (admin) */
export async function GET() {
    try {
        const events = getEvents();
        const summary = getAnalyticsSummary();
        return NextResponse.json({ events, summary });
    } catch (error) {
        console.error("Log API error:", error);
        return NextResponse.json(
            { error: "Internal server error fetching logs." },
            { status: 500 }
        );
    }
}
