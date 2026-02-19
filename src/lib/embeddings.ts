// ============================================================
// Embeddings — real neural text embeddings via Sentence-BERT.
// Uses @xenova/transformers to run all-MiniLM-L6-v2 locally
// in Node.js (ONNX runtime). Model is auto-downloaded &
// cached on first call (~23 MB, takes ~10 s on cold start).
// ============================================================

/* eslint-disable @typescript-eslint/no-explicit-any */

let pipeline: any = null;     // the transformers.js pipeline() function
let embedder: any = null;     // loaded model instance
let loading: Promise<any> | null = null; // dedup concurrent init calls

/**
 * Lazily initialise the embedding pipeline.
 * Multiple callers that arrive before the model is ready
 * will all await the same promise (no double-loads).
 */
async function getEmbedder() {
    if (embedder) return embedder;

    if (!loading) {
        loading = (async () => {
            // Dynamic import so Next.js doesn't try to bundle it client-side
            const transformers = await import("@xenova/transformers");
            pipeline = transformers.pipeline;

            // Use the quantised (int8) variant for faster load
            embedder = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", {
                quantized: true,
            });
            return embedder;
        })();
    }
    return loading;
}

/**
 * Embed a single text string → 384-dimensional float array.
 */
export async function embed(text: string): Promise<number[]> {
    const model = await getEmbedder();
    const output = await model(text, { pooling: "mean", normalize: true });
    return Array.from(output.data as Float32Array);
}

/**
 * Embed multiple texts in sequence (model is single-threaded ONNX,
 * so true batching has minimal benefit here).
 */
export async function embedBatch(texts: string[]): Promise<number[][]> {
    const results: number[][] = [];
    for (const t of texts) {
        results.push(await embed(t));
    }
    return results;
}
