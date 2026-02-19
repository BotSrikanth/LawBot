// ============================================================
// API Route: /api/referral — get legal aid contacts
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { getReferrals } from "@/lib/referral";

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const state = searchParams.get("state") || undefined;

        const contacts = getReferrals(state);
        return NextResponse.json({ contacts });
    } catch (error) {
        console.error("Referral API error:", error);
        return NextResponse.json(
            { error: "Internal server error fetching referrals." },
            { status: 500 }
        );
    }
}
