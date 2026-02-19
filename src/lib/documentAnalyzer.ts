// ============================================================
// Document Analyzer — chunk-and-embed pipeline for uploaded
// documents. Splits document text into overlapping chunks,
// embeds each chunk, and cross-references against the legal
// knowledge base to find clause-level legal matches.
// ============================================================

import { embed } from "./embeddings";
import { vectorSearch, VectorSearchResult } from "./vectorDb";

// ── Types ─────────────────────────────────────────────────────

export interface DocumentChunk {
    index: number;
    text: string;
    startChar: number;
    endChar: number;
}

export interface ChunkAnalysis {
    chunk: DocumentChunk;
    topMatches: VectorSearchResult[];
    bestScore: number;
    summary: string; // one-line summary of what this chunk is about legally
}

export interface DocumentAnalysis {
    documentName: string;
    totalChunks: number;
    totalCharacters: number;
    chunks: ChunkAnalysis[];
    /** Top unique legal provisions matched across all chunks, deduplicated */
    topProvisions: VectorSearchResult[];
    /** Average best-match score across all chunks */
    averageRelevance: number;
}

// ── Chunking ──────────────────────────────────────────────────

const CHUNK_SIZE = 500;       // characters per chunk
const CHUNK_OVERLAP = 100;    // overlap between consecutive chunks
const MAX_CHUNKS = 30;        // cap to avoid very long documents overwhelming the system

/**
 * Split document text into overlapping chunks.
 * Uses a sentence-aware strategy: tries to break at sentence
 * boundaries (., !, ?) within the chunk window.
 */
export function chunkDocument(text: string): DocumentChunk[] {
    const cleaned = text.replace(/\s+/g, " ").trim();
    if (cleaned.length === 0) return [];

    const chunks: DocumentChunk[] = [];
    let start = 0;
    let index = 0;

    while (start < cleaned.length && index < MAX_CHUNKS) {
        let end = Math.min(start + CHUNK_SIZE, cleaned.length);

        // Try to break at a sentence boundary
        if (end < cleaned.length) {
            const window = cleaned.substring(start, end);
            const lastSentenceEnd = Math.max(
                window.lastIndexOf(". "),
                window.lastIndexOf("! "),
                window.lastIndexOf("? "),
                window.lastIndexOf(".\n"),
                window.lastIndexOf("\n\n")
            );
            if (lastSentenceEnd > CHUNK_SIZE * 0.4) {
                end = start + lastSentenceEnd + 1;
            }
        }

        const chunkText = cleaned.substring(start, end).trim();
        if (chunkText.length > 20) { // skip very short fragments
            chunks.push({
                index,
                text: chunkText,
                startChar: start,
                endChar: end,
            });
            index++;
        }

        start = end - CHUNK_OVERLAP;
        if (start <= chunks[chunks.length - 1]?.startChar) {
            start = end; // prevent infinite loop on edge cases
        }
    }

    return chunks;
}

// ── Analysis ──────────────────────────────────────────────────

/**
 * Build a one-line summary of what legal issues a chunk relates to,
 * based on its top match.
 */
function summariseChunkMatch(chunk: DocumentChunk, matches: VectorSearchResult[]): string {
    if (matches.length === 0 || matches[0].score < 0.15) {
        return "No strong legal relevance detected in this section.";
    }
    const top = matches[0];
    return `This section may relate to ${top.entry.title} (${top.entry.act}, ${top.entry.section}) — relevance: ${(top.score * 100).toFixed(0)}%.`;
}

/**
 * Analyse an uploaded document:
 * 1. Chunk the text into overlapping segments
 * 2. Embed & search each chunk against the legal knowledge base
 * 3. Deduplicate and rank the overall provisions found
 * 4. Return structured analysis with per-chunk and overall results
 */
export async function analyzeDocument(
    documentContent: string,
    documentName: string
): Promise<DocumentAnalysis> {
    console.log(`[DocAnalyzer] Analysing "${documentName}" (${documentContent.length} chars)…`);

    const chunks = chunkDocument(documentContent);
    console.log(`[DocAnalyzer] Split into ${chunks.length} chunks.`);

    // Analyse each chunk
    const chunkAnalyses: ChunkAnalysis[] = [];
    for (const chunk of chunks) {
        const topMatches = await vectorSearch(chunk.text, 3);
        const bestScore = topMatches.length > 0 ? topMatches[0].score : 0;

        chunkAnalyses.push({
            chunk,
            topMatches,
            bestScore,
            summary: summariseChunkMatch(chunk, topMatches),
        });
    }

    // Deduplicate top provisions across all chunks
    const provisionMap = new Map<string, VectorSearchResult>();
    for (const ca of chunkAnalyses) {
        for (const match of ca.topMatches) {
            const key = match.entry.id;
            const existing = provisionMap.get(key);
            if (!existing || match.score > existing.score) {
                provisionMap.set(key, match);
            }
        }
    }
    const topProvisions = Array.from(provisionMap.values())
        .sort((a, b) => b.score - a.score)
        .slice(0, 8);

    // Average relevance
    const averageRelevance =
        chunkAnalyses.length > 0
            ? chunkAnalyses.reduce((sum, ca) => sum + ca.bestScore, 0) / chunkAnalyses.length
            : 0;

    console.log(
        `[DocAnalyzer] Found ${topProvisions.length} unique provisions. Avg relevance: ${(averageRelevance * 100).toFixed(1)}%.`
    );

    return {
        documentName,
        totalChunks: chunks.length,
        totalCharacters: documentContent.length,
        chunks: chunkAnalyses,
        topProvisions,
        averageRelevance,
    };
}

/**
 * Format document analysis as a text summary for the LLM prompt.
 */
export function formatAnalysisForLLM(analysis: DocumentAnalysis): string {
    let text = `📄 DOCUMENT ANALYSIS: "${analysis.documentName}"\n`;
    text += `Document size: ${analysis.totalCharacters.toLocaleString()} characters, split into ${analysis.totalChunks} sections.\n`;
    text += `Average legal relevance: ${(analysis.averageRelevance * 100).toFixed(0)}%\n\n`;

    text += `KEY FINDINGS BY SECTION:\n`;
    for (const ca of analysis.chunks) {
        if (ca.bestScore >= 0.15) {
            text += `\n[Section ${ca.chunk.index + 1}] (chars ${ca.chunk.startChar}–${ca.chunk.endChar}):\n`;
            text += `  Text excerpt: "${ca.chunk.text.substring(0, 150)}…"\n`;
            text += `  ${ca.summary}\n`;
            for (const m of ca.topMatches.slice(0, 2)) {
                text += `  → ${m.entry.act}, ${m.entry.section}: ${m.entry.content.substring(0, 100)}… (score: ${m.score.toFixed(3)})\n`;
            }
        }
    }

    text += `\nOVERALL MATCHED PROVISIONS:\n`;
    for (const p of analysis.topProvisions) {
        text += `- ${p.entry.act}, ${p.entry.section} — ${p.entry.title} (score: ${p.score.toFixed(3)})\n`;
    }

    return text;
}
