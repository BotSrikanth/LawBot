// ============================================================
// Analytics Logger — in-memory event tracking for query
// classification, confidence, drafts, referrals, downloads.
// ============================================================

import { AnalyticsEvent, AnalyticsEventType } from "@/types";

/** In-memory event store (server-side singleton) */
const eventStore: AnalyticsEvent[] = [];

/** Generate a simple unique ID */
function generateId(): string {
    return `evt_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

/** Log an analytics event */
export function logEvent(
    type: AnalyticsEventType,
    metadata: Record<string, unknown> = {}
): AnalyticsEvent {
    const event: AnalyticsEvent = {
        id: generateId(),
        type,
        timestamp: new Date().toISOString(),
        metadata,
    };
    eventStore.push(event);

    // Keep only last 1000 events to prevent memory leaks
    if (eventStore.length > 1000) {
        eventStore.splice(0, eventStore.length - 1000);
    }

    return event;
}

/** Retrieve all logged events (most recent first) */
export function getEvents(): AnalyticsEvent[] {
    return [...eventStore].reverse();
}

/** Get summary analytics */
export function getAnalyticsSummary(): Record<string, number> {
    const summary: Record<string, number> = {};
    for (const event of eventStore) {
        summary[event.type] = (summary[event.type] || 0) + 1;
    }
    return summary;
}

/** Clear all events */
export function clearEvents(): void {
    eventStore.length = 0;
}
