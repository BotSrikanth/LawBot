// ============================================================
// useAnalytics — fire-and-forget event logging hook
// ============================================================

"use client";

import { useCallback } from "react";
import { AnalyticsEventType } from "@/types";

/**
 * Custom hook for logging analytics events.
 * Sends a POST to /api/log in the background.
 */
export function useAnalytics() {
    const track = useCallback(
        (type: AnalyticsEventType, metadata: Record<string, unknown> = {}) => {
            // Fire-and-forget — don't await
            fetch("/api/log", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ type, metadata }),
            }).catch(() => {
                // Silently fail — analytics should never break the app
            });
        },
        []
    );

    return { track };
}
