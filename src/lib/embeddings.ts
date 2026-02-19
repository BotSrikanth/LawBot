// ============================================================
// Embeddings — lightweight TF-IDF vectorizer for text similarity.
//
// Replaces the ONNX-based Sentence-BERT embeddings to ensure
// compatibility with serverless environments (Vercel, etc.)
// where native binaries and large model downloads aren't viable.
//
// Produces 512-dimensional TF-IDF vectors using hashed features.
// While less sophisticated than neural embeddings, this approach:
//   - Works in ALL environments (no native deps)
//   - Zero cold-start time (no model download)
//   - Pairs well with the keyword overlap scoring in vectorDb
// ============================================================

/** Dimensionality of the output vectors */
const VECTOR_DIM = 512;

/**
 * Simple hash function to map tokens to vector dimensions.
 * Uses FNV-1a for fast, reasonable distribution.
 */
function fnv1a(str: string): number {
    let hash = 2166136261;
    for (let i = 0; i < str.length; i++) {
        hash ^= str.charCodeAt(i);
        hash = (hash * 16777619) >>> 0;
    }
    return hash;
}

/**
 * Tokenise text into lowercase n-grams (unigrams + bigrams).
 * Supports Latin, Devanagari (Hindi), and other Unicode scripts.
 */
function tokenise(text: string): string[] {
    const words = text
        .toLowerCase()
        // Keep letters (any script), digits, spaces, and ₹
        .replace(/[^\p{L}\p{N}\s₹]/gu, " ")
        .split(/\s+/)
        .filter((w) => w.length > 1);

    const tokens: string[] = [...words];

    // Add bigrams for phrase-level features
    for (let i = 0; i < words.length - 1; i++) {
        tokens.push(`${words[i]}_${words[i + 1]}`);
    }

    return tokens;
}

/**
 * Build a TF-IDF-style hashed feature vector from text.
 * Each token is hashed to a dimension; the value is the
 * normalised term frequency.
 */
function buildVector(text: string): number[] {
    const vec = new Float64Array(VECTOR_DIM);
    const tokens = tokenise(text);

    if (tokens.length === 0) return Array.from(vec);

    // Count term frequencies per hashed dimension
    for (const token of tokens) {
        const dim = fnv1a(token) % VECTOR_DIM;
        // Use signed hashing to reduce collisions
        const sign = fnv1a(token + "_sign") % 2 === 0 ? 1 : -1;
        vec[dim] += sign;
    }

    // L2 normalise
    let norm = 0;
    for (let i = 0; i < VECTOR_DIM; i++) {
        norm += vec[i] * vec[i];
    }
    norm = Math.sqrt(norm);
    if (norm > 0) {
        for (let i = 0; i < VECTOR_DIM; i++) {
            vec[i] /= norm;
        }
    }

    return Array.from(vec);
}

/**
 * Embed a single text string → 512-dimensional float array.
 */
export async function embed(text: string): Promise<number[]> {
    return buildVector(text);
}

/**
 * Embed multiple texts.
 */
export async function embedBatch(texts: string[]): Promise<number[][]> {
    return texts.map((t) => buildVector(t));
}
