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
            "blackmail", "forgery", "dacoity", "abduction", "homicide", "drugs", "narcotics",
            // Hindi
            "हत्या", "चोरी", "डकैती", "बलात्कार", "गिरफ्तारी", "जमानत", "अपहरण",
            "लूट", "मारपीट", "धमकी", "नशा", "एफआईआर", "एफ.आई.आर"],
        domain: "criminal",
    },
    // Labour / Employment
    {
        keywords: ["salary", "wages", "employer", "employee", "resignation", "termination",
            "final settlement", "provident fund", "epf", "pf", "gratuity", "labour",
            "labor", "workplace", "retrenchment", "layoff", "minimum wages", "overtime",
            "industrial dispute", "trade union", "maternity leave", "sexual harassment workplace",
            "posh", "bonus", "employment contract",
            // Hindi
            "वेतन", "तनख्वाह", "नौकरी", "कर्मचारी", "नियोक्ता", "इस्तीफा", "बर्खास्तगी",
            "भविष्य निधि", "ग्रेच्युटी", "मजदूरी", "कारखाना", "श्रमिक", "मजदूर"],
        domain: "labour",
    },
    // Consumer
    {
        keywords: ["refund", "defective product", "warranty", "consumer complaint", "overcharging",
            "billing", "e-commerce", "online purchase", "seller", "manufacturer", "delivery",
            "deficient service", "misleading advertisement", "unfair trade", "replacement",
            "consumer forum", "consumer court", "product liability", "edaakhil",
            // Hindi
            "रिफंड", "वापसी", "खराब सामान", "उपभोक्ता", "शिकायत", "धोखाधड़ी", "ऑनलाइन खरीदी",
            "विक्रेता", "दुकानदार", "बिल", "वारंटी", "गारंटी", "उपभोक्ता फोरम"],
        domain: "consumer",
    },
    // Property
    {
        keywords: ["land", "property", "rent", "tenant", "landlord", "lease", "eviction",
            "encroachment", "boundary", "possession", "title deed", "mutation", "registry",
            "stamp duty", "rera", "builder", "flat", "apartment", "real estate", "transfer of property",
            "easement", "adverse possession", "property damage", "broke house", "land acquisition",
            "demolished", "construction damage",
            // Hindi
            "जमीन", "ज़मीन", "संपत्ति", "किराया", "किरायेदार", "मकान मालिक", "कब्जा",
            "अतिक्रमण", "रजिस्ट्री", "मकान", "फ्लैट", "बिल्डर", "प्लॉट", "भूमि"],
        domain: "property",
    },
    // Family
    {
        keywords: ["divorce", "custody", "maintenance", "alimony", "domestic violence",
            "child support", "marriage", "dowry", "adoption", "guardianship", "succession",
            "inheritance", "will", "hindu marriage", "muslim divorce", "khula", "mehr",
            "protection of women",
            // Hindi
            "तलाक", "शादी", "विवाह", "दहेज", "घरेलू हिंसा", "गुजारा भत्ता", "भरण पोषण",
            "बच्चे की कस्टडी", "गोद लेना", "वसीयत", "उत्तराधिकार", "पत्नी", "पति"],
        domain: "family",
    },
    // Education
    {
        keywords: ["school", "college", "university", "teacher", "student", "exam", "marks",
            "admission", "principal", "academic", "education", "ragging", "fee hike",
            "scholarship", "degree", "certificate", "ugc", "aicte",
            // Hindi
            "स्कूल", "कॉलेज", "विश्वविद्यालय", "शिक्षक", "छात्र", "परीक्षा", "अंक",
            "दाखिला", "शिक्षा", "रैगिंग", "फीस", "छात्रवृत्ति", "डिग्री"],
        domain: "education",
    },
    // Contract
    {
        keywords: ["agreement", "breach of contract", "partnership", "service contract",
            "business dispute", "contract", "indemnity", "guarantee", "surety",
            "specific performance", "damages", "penalty clause", "arbitration",
            // Hindi
            "अनुबंध", "समझौता", "साझेदारी", "करार", "मध्यस्थता", "क्षतिपूर्ति",
            "व्यापार विवाद", "गारंटी"],
        domain: "contract",
    },
    // Corporate
    {
        keywords: ["company", "director", "shareholder", "board meeting", "annual return",
            "roc", "mca", "incorporation", "llp", "memorandum", "articles of association",
            "oppression", "mismanagement", "winding up", "nclt", "nclat",
            // Hindi
            "कंपनी", "निदेशक", "शेयरधारक", "निगमन"],
        domain: "corporate",
    },
    // Nuisance
    {
        keywords: ["noise", "dog barking", "neighbor", "neighbour", "disturbance",
            "pollution", "garbage", "public nuisance", "noise pollution",
            // Hindi
            "शोर", "कुत्ता", "पड़ोसी", "प्रदूषण", "कचरा", "उपद्रव"],
        domain: "nuisance",
    },
];

// ── Soft keyword pools (fallback for ambiguous queries) ──────

const SOFT_KEYWORDS: Record<string, string[]> = {
    consumer: ["product", "service", "buy", "purchase", "price", "brand", "shop", "store", "complaint",
        "सामान", "सेवा", "खरीदना", "दुकान", "कीमत"],
    labour: ["work", "job", "office", "company fired", "notice period", "hr",
        "काम", "दफ्तर", "ऑफिस", "निकाला"],
    property: ["house", "plot", "construction", "neighbor dispute", "property tax", "broke", "damage",
        "wall", "building", "demolished", "repair", "broken",
        "घर", "मकान", "दीवार", "निर्माण", "टूटा", "नुकसान", "मरम्मत"],
    family: ["wife", "husband", "child", "parent", "senior citizen", "elderly",
        "पत्नी", "पति", "बच्चा", "बच्चे", "माता", "पिता", "बुजुर्ग"],
    general_civil: ["rti", "information", "court", "suit", "civil", "injunction", "decree",
        "writ", "petition", "appeal", "fundamental rights", "accident", "insurance", "claim",
        "compensation", "damage", "accidentally", "mistake", "negligence",
        "अदालत", "कोर्ट", "मुकदमा", "याचिका", "अपील", "हक", "अधिकार", "बीमा",
        "दुर्घटना", "मुआवजा", "गलती", "सूचना"],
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
