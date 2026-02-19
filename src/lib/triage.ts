// ============================================================
// Triage Classifier — strict domain-based intent classification.
//
// Maps user queries to one of 10 legal domains using keyword
// matching with hard routing rules. Criminal queries trigger
// immediate referral.
// ============================================================

import { TriageCategory, TriageResult } from "@/types";

// ── Hard routing rules (checked FIRST, highest priority) ─────

interface HardRoute {
    keywords: string[];
    domain: TriageCategory;
}

const HARD_ROUTES: HardRoute[] = [
    // Criminal (absolute priority)
    {
        keywords: ["murder", "kill", "assault", "robbery", "theft", "steal", "kidnap",
            "rape", "sexual assault", "fir", "arrest", "bail", "terrorism", "extortion",
            "blackmail", "forgery", "dacoity", "abduction", "homicide", "drugs", "narcotics"],
        domain: "criminal",
    },
    // Labour / Employment
    {
        keywords: ["salary", "wages", "employer", "employee", "resignation", "termination",
            "final settlement", "provident fund", "epf", "pf", "gratuity", "labour",
            "labor", "workplace", "retrenchment", "layoff", "minimum wages", "overtime",
            "industrial dispute", "trade union", "maternity leave", "sexual harassment workplace",
            "posh", "bonus", "employment contract"],
        domain: "labour",
    },
    // Consumer
    {
        keywords: ["refund", "defective product", "warranty", "consumer complaint", "overcharging",
            "billing", "e-commerce", "online purchase", "seller", "manufacturer", "delivery",
            "deficient service", "misleading advertisement", "unfair trade", "replacement",
            "consumer forum", "consumer court", "product liability", "edaakhil"],
        domain: "consumer",
    },
    // Property
    {
        keywords: ["land", "property", "rent", "tenant", "landlord", "lease", "eviction",
            "encroachment", "boundary", "possession", "title deed", "mutation", "registry",
            "stamp duty", "rera", "builder", "flat", "apartment", "real estate", "transfer of property",
            "easement", "adverse possession", "property damage", "broke house", "land acquisition",
            "demolished", "construction damage"],
        domain: "property",
    },
    // Family
    {
        keywords: ["divorce", "custody", "maintenance", "alimony", "domestic violence",
            "child support", "marriage", "dowry", "adoption", "guardianship", "succession",
            "inheritance", "will", "hindu marriage", "muslim divorce", "khula", "mehr",
            "protection of women"],
        domain: "family",
    },
    // Education
    {
        keywords: ["school", "college", "university", "teacher", "student", "exam", "marks",
            "admission", "principal", "academic", "education", "ragging", "fee hike",
            "scholarship", "degree", "certificate", "ugc", "aicte"],
        domain: "education",
    },
    // Contract
    {
        keywords: ["agreement", "breach of contract", "partnership", "service contract",
            "business dispute", "contract", "indemnity", "guarantee", "surety",
            "specific performance", "damages", "penalty clause", "arbitration"],
        domain: "contract",
    },
    // Corporate
    {
        keywords: ["company", "director", "shareholder", "board meeting", "annual return",
            "roc", "mca", "incorporation", "llp", "memorandum", "articles of association",
            "oppression", "mismanagement", "winding up", "nclt", "nclat"],
        domain: "corporate",
    },
    // Nuisance
    {
        keywords: ["noise", "dog barking", "neighbor", "neighbour", "disturbance",
            "pollution", "garbage", "public nuisance", "noise pollution"],
        domain: "nuisance",
    },
];

// ── Soft keyword pools (fallback for ambiguous queries) ──────

const SOFT_KEYWORDS: Record<string, string[]> = {
    consumer: ["product", "service", "buy", "purchase", "price", "brand", "shop", "store", "complaint"],
    labour: ["work", "job", "office", "company fired", "notice period", "hr"],
    property: ["house", "plot", "construction", "neighbor dispute", "property tax", "broke", "damage",
        "wall", "building", "demolished", "repair", "broken"],
    family: ["wife", "husband", "child", "parent", "senior citizen", "elderly"],
    general_civil: ["rti", "information", "court", "suit", "civil", "injunction", "decree",
        "writ", "petition", "appeal", "fundamental rights", "accident", "insurance", "claim",
        "compensation", "damage", "accidentally", "mistake", "negligence"],
};

/**
 * Classify a user query into a strict legal domain.
 *
 * Priority:
 *   1. Hard routing rules (exact keyword match)
 *   2. Soft keyword pools (fallback)
 *   3. out_of_scope if nothing matches
 */
export function classifyQuery(query: string): TriageResult {
    const normalised = query.toLowerCase();

    // ── Pass 1: Hard routing (strict domain match) ───────────
    let bestHard: { domain: TriageCategory; matches: string[] } | null = null;

    for (const route of HARD_ROUTES) {
        const matches = route.keywords.filter((kw) => normalised.includes(kw));
        if (matches.length > 0) {
            // Criminal always wins
            if (route.domain === "criminal") {
                return {
                    category: "criminal",
                    confidence: Math.min(95, 50 + matches.length * 15),
                    keywords: matches,
                    shouldRefer: true,
                };
            }
            // Track the best non-criminal hard match
            if (!bestHard || matches.length > bestHard.matches.length) {
                bestHard = { domain: route.domain, matches };
            }
        }
    }

    if (bestHard) {
        const confidence = Math.min(95, 45 + bestHard.matches.length * 12);
        return {
            category: bestHard.domain,
            confidence,
            keywords: bestHard.matches,
            shouldRefer: confidence < 70,
        };
    }

    // ── Pass 2: Soft keyword fallback ────────────────────────
    let bestSoft: { domain: TriageCategory; matches: string[] } | null = null;

    for (const [domain, keywords] of Object.entries(SOFT_KEYWORDS)) {
        const matches = keywords.filter((kw) => normalised.includes(kw));
        if (matches.length > 0) {
            if (!bestSoft || matches.length > bestSoft.matches.length) {
                bestSoft = { domain: domain as TriageCategory, matches };
            }
        }
    }

    if (bestSoft) {
        const confidence = Math.min(85, 30 + bestSoft.matches.length * 12);
        return {
            category: bestSoft.domain,
            confidence,
            keywords: bestSoft.matches,
            shouldRefer: confidence < 70,
        };
    }

    // ── Pass 3: No match → out_of_scope ──────────────────────
    return {
        category: "out_of_scope",
        confidence: 20,
        keywords: [],
        shouldRefer: true,
    };
}
