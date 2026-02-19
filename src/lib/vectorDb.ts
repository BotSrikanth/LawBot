// ============================================================
// Vector Store — Domain-Partitioned Hybrid Search
//
// Combines two signals for each query:
//   1. Neural cosine-similarity  (Sentence-BERT embeddings)
//   2. Keyword overlap score     (BM25-style TF matching)
//
// NEW: Domain filtering before scoring prevents cross-domain
// contamination. Similarity threshold discards weak matches.
//
// final_score = α × cosine + (1 – α) × keyword_score
//   where α = 0.65 (tunable)
// ============================================================

import { embed, embedBatch } from "./embeddings";
import { legalKnowledgeBase } from "./legalData";
import { LegalKnowledgeEntry } from "@/types";

// ── Types ─────────────────────────────────────────────────────

export interface VectorSearchResult {
    entry: LegalKnowledgeEntry;
    score: number;        // combined hybrid score, 0 → 1
    cosineScore: number;  // raw neural similarity
    keywordScore: number; // raw keyword overlap score
    domainAligned: boolean; // whether entry domain matches query domain
}

// ── Tuning parameters ────────────────────────────────────────

/** Weight for semantic vs keyword.  0.65 = 65% semantic, 35% keyword */
const SEMANTIC_WEIGHT = 0.65;

/** Minimum combined score to include in results */
const SIMILARITY_THRESHOLD = 0.15;

// ── In-memory vector index ────────────────────────────────────

interface IndexEntry {
    entry: LegalKnowledgeEntry;
    vector: number[];
    tokens: Set<string>;   // pre-tokenised keywords for fast lookup
}

let index: IndexEntry[] = [];
let indexReady = false;
let indexing: Promise<void> | null = null;
let lastEntryCount = 0;  // track if legalData changed

/** Tokenise text into lowercase stems for keyword matching (Unicode-aware) */
function tokenise(text: string): Set<string> {
    return new Set(
        text
            .toLowerCase()
            .replace(/[^\p{L}\p{N}\s₹]/gu, " ")
            .split(/\s+/)
            .filter((w) => w.length > 2)
    );
}

/**
 * Build the vector index: embed + tokenise every entry.
 * Called once on the first search; subsequent calls are no-ops.
 */
async function ensureIndex(): Promise<void> {
    // Invalidate if legalData changed (hot-reload)
    if (indexReady && legalKnowledgeBase.length !== lastEntryCount) {
        console.log(`[VectorStore] Data changed (${lastEntryCount} → ${legalKnowledgeBase.length}), rebuilding index…`);
        indexReady = false;
        indexing = null;
        index = [];
    }
    if (indexReady) return;
    if (indexing) {
        await indexing;
        return;
    }

    indexing = (async () => {
        console.log("[VectorStore] Building hybrid index – embedding legal knowledge base …");

        const embeddingTexts = legalKnowledgeBase.map(
            (e) =>
                `${e.title}. ${e.act}, ${e.section}. ${e.content}. Keywords: ${e.keywords.join(", ")}`
        );

        const vectors = await embedBatch(embeddingTexts);

        index = legalKnowledgeBase.map((entry, i) => ({
            entry,
            vector: vectors[i],
            tokens: tokenise(
                `${entry.title} ${entry.act} ${entry.section} ${entry.content} ${entry.keywords.join(" ")} ${entry.caseLaw || ""}`
            ),
        }));

        indexReady = true;
        lastEntryCount = legalKnowledgeBase.length;
        console.log(`[VectorStore] Hybrid index ready – ${index.length} entries embedded & tokenised.`);
    })();

    await indexing;
}

// ── Cosine similarity ─────────────────────────────────────────

function cosine(a: number[], b: number[]): number {
    let dot = 0,
        normA = 0,
        normB = 0;
    for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i];
        normA += a[i] * a[i];
        normB += b[i] * b[i];
    }
    const denom = Math.sqrt(normA) * Math.sqrt(normB);
    return denom === 0 ? 0 : dot / denom;
}

// ── Keyword overlap (Jaccard-like) ────────────────────────────

function keywordOverlap(queryTokens: Set<string>, docTokens: Set<string>): number {
    if (queryTokens.size === 0 || docTokens.size === 0) return 0;

    let intersection = 0;
    for (const t of queryTokens) {
        if (docTokens.has(t)) intersection++;
    }

    // Weighted: how much of the query is covered by the doc
    const queryCoverage = intersection / queryTokens.size;
    // Plus a fraction of Jaccard to reward focused docs
    const jaccard = intersection / (queryTokens.size + docTokens.size - intersection);

    return 0.7 * queryCoverage + 0.3 * jaccard;
}

// ── Domain mapping helpers ────────────────────────────────────

/** Related domains that can cross-match */
const RELATED_DOMAINS: Record<string, string[]> = {
    consumer: ["contract"],
    labour: [],
    property: ["general_civil"],
    contract: ["consumer", "corporate"],
    family: [],
    education: [],
    nuisance: ["general_civil"],
    corporate: ["contract"],
    general_civil: ["property", "contract", "nuisance"],
    criminal: [],
};

/** Check if entry domain aligns with query domain */
function isDomainAligned(entryDomain: string, queryDomain: string): boolean {
    if (!queryDomain || queryDomain === "out_of_scope") return true; // no filter
    if (entryDomain === queryDomain) return true;
    const related = RELATED_DOMAINS[queryDomain] || [];
    return related.includes(entryDomain);
}

// ── Public API ────────────────────────────────────────────────

/**
 * Domain-partitioned hybrid search: retrieve the `topK` most
 * relevant entries using combined semantic + keyword scoring.
 *
 * When domain is provided, only entries matching that domain
 * (or related domains) are searched. Results below the
 * similarity threshold are discarded.
 */
export async function vectorSearch(
    query: string,
    topK: number = 5,
    domain?: string
): Promise<VectorSearchResult[]> {
    await ensureIndex();

    // Filter by domain BEFORE scoring (prevents cross-domain contamination)
    const searchPool = domain
        ? index.filter((item) => isDomainAligned(item.entry.domain, domain))
        : index;

    console.log(`[VectorStore] Searching ${searchPool.length}/${index.length} entries (domain: ${domain || "all"})`);

    // Semantic: embed the query
    const queryVec = await embed(query);

    // Keyword: tokenise the query
    const queryTokens = tokenise(query);

    const scored: VectorSearchResult[] = searchPool.map((item) => {
        const cosineScore = cosine(queryVec, item.vector);
        const kwScore = keywordOverlap(queryTokens, item.tokens);

        return {
            entry: item.entry,
            cosineScore,
            keywordScore: kwScore,
            score: SEMANTIC_WEIGHT * cosineScore + (1 - SEMANTIC_WEIGHT) * kwScore,
            domainAligned: domain ? isDomainAligned(item.entry.domain, domain) : true,
        };
    });

    // Apply similarity threshold
    const filtered = scored.filter((r) => r.score >= SIMILARITY_THRESHOLD);

    filtered.sort((a, b) => b.score - a.score);
    return filtered.slice(0, topK);
}

/**
 * Citation coverage: fraction of top-K results with a meaningful
 * hybrid score (threshold tuned for the combined scoring).
 */
export function citationCoverage(results: VectorSearchResult[]): number {
    if (results.length === 0) return 0;
    const relevant = results.filter((r) => r.score >= 0.20).length;
    return Math.round((relevant / results.length) * 100);
}
