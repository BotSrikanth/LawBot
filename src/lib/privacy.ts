// ============================================================
// Privacy Layer — AES encryption mock, consent management,
// and auto-purge simulation. No data is permanently stored.
// ============================================================

/** Simulated AES-256 encryption (mock — uses base64 encoding) */
export function encryptData(plaintext: string): string {
    // In production, use Web Crypto API with AES-GCM
    // This mock simply base64-encodes for demonstration
    if (typeof window !== "undefined") {
        return btoa(unescape(encodeURIComponent(plaintext)));
    }
    return Buffer.from(plaintext, "utf-8").toString("base64");
}

/** Simulated AES-256 decryption (mock — uses base64 decoding) */
export function decryptData(ciphertext: string): string {
    if (typeof window !== "undefined") {
        return decodeURIComponent(escape(atob(ciphertext)));
    }
    return Buffer.from(ciphertext, "base64").toString("utf-8");
}

/** Check if user has given consent (stored in localStorage) */
export function hasConsent(): boolean {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("legal_companion_consent") === "true";
}

/** Set user consent */
export function setConsent(value: boolean): void {
    if (typeof window === "undefined") return;
    localStorage.setItem("legal_companion_consent", String(value));
}

/**
 * Auto-purge simulation — clears all session data.
 * Called when user navigates away or after a timeout.
 */
export function autoPurge(): void {
    if (typeof window === "undefined") return;
    // Clear any temporary query data from sessionStorage
    sessionStorage.removeItem("legal_companion_query");
    sessionStorage.removeItem("legal_companion_result");
    sessionStorage.removeItem("legal_companion_draft");
}

/**
 * Schedule auto-purge after a specified timeout (default 30 min).
 * Returns a cleanup function to cancel the timer.
 */
export function scheduleAutoPurge(timeoutMs: number = 30 * 60 * 1000): () => void {
    const timer = setTimeout(() => {
        autoPurge();
    }, timeoutMs);
    return () => clearTimeout(timer);
}
