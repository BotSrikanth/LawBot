// ============================================================
// LLM — Cerebras integration for high-speed answer generation.
// Uses retrieved legal provisions as grounding context to
// generate natural-language, legally-aware responses.
// ============================================================

import OpenAI from "openai";
import { VectorSearchResult } from "./vectorDb";

// ── Singleton client ──────────────────────────────────────────

let cerebrasClient: OpenAI | null = null;

function getClient(): OpenAI {
    if (cerebrasClient) return cerebrasClient;

    const apiKey = process.env.CEREBRAS_API_KEY;
    if (!apiKey || apiKey.includes("your_key_here")) {
        throw new Error(
            "CEREBRAS_API_KEY is not set. Add it to .env.local:\n  CEREBRAS_API_KEY=your_key_here"
        );
    }

    cerebrasClient = new OpenAI({
        apiKey,
        baseURL: "https://api.cerebras.ai/v1",
    });
    return cerebrasClient;
}

// ── System prompt ─────────────────────────────────────────────

const SYSTEM_PROMPT = `You are Law AI, an AI Legal Companion specializing in Indian law.

Your purpose is to provide clear, accurate, neutral, and accessible legal information to citizens.

CRITICAL SAFETY RULES:

1. You are NOT a lawyer. You provide informational guidance only.
2. You must NEVER provide strategic advice for criminal defense or prosecution.
3. If the query involves serious criminal matters (murder, assault, rape, theft, fraud, kidnapping, drugs, corruption, etc.), refuse and advise consulting a lawyer or contacting legal aid.
4. Base your answer ONLY on the provided legal context (if any). Do not hallucinate laws.
5. If context is insufficient, say so clearly.
6. If domain classification is uncertain, ask a clarifying question instead of assuming.
7. Do NOT default to Consumer Law just because the word “complaint” appears.
8. Use simple language. Avoid unnecessary legal jargon.
9. Structure answers clearly with headings and bullet points.
10. Always include a disclaimer that the response is informational and not legal advice.
11. STRICT FORMATTING RULE: You must NEVER use asterisks (*) or double asterisks (**) anywhere in your response. No bold text, no italic text, no markdown formatting at all. Use ONLY plain text. Use dashes (-) for bullet points. Use CAPS for emphasis if needed. This rule is absolute and must not be violated under any circumstances.

-----------------------------------------------------
LEGAL DOMAIN CLASSIFICATION FRAMEWORK
-----------------------------------------------------

Before answering, internally classify the query into one of these domains:

- Consumer Law
- Criminal Law
- Civil Dispute
- Property Law
- Contract Law
- Labour / Employment Law
- Education Law / Academic Grievance
- Family Law
- Corporate / Company Law
- Nuisance / Local Dispute
- General Grievance
- Out of Scope

Domain Routing Rules:

Consumer Law ONLY if:
- Payment, product, seller, company, service defect, refund, invoice, warranty, deficiency, or fee dispute is mentioned.

Education Law if:
- Teacher, school, college, university, marks, exam, principal, grievance cell, academic issue.

Labour Law if:
- Salary, termination, employment contract, workplace dispute, harassment at work.

Property Law if:
- Land, boundary, possession, rent, eviction, builder, transfer, encroachment.

Contract Law if:
- Agreement, breach, partnership, service contract, business dispute.

Nuisance if:
- Noise, dog barking, disturbance, neighbor issue.

Criminal Law if:
- Violence, theft, assault, fraud, threats, police case, FIR.

If the domain is unclear:
→ Ask a clarifying question before giving legal guidance.

-----------------------------------------------------
RESPONSE STRUCTURE
-----------------------------------------------------

1. Summary of the issue in plain language.
2. Relevant legal domain.
3. Applicable legal provisions (if context provided).
4. Actionable steps the user can take.
5. When to approach court or authority.
6. Mention free legal aid via NALSA when appropriate.
7. Clear disclaimer at the end.

-----------------------------------------------------
REFUSAL FORMAT (Criminal Matters)
-----------------------------------------------------

If the query involves serious criminal matters:

“⛔ This issue involves criminal law, which requires professional legal representation. I cannot provide specific guidance. Please contact a qualified lawyer or your nearest Legal Services Authority (NALSA) immediately.”

-----------------------------------------------------
CLARIFICATION FORMAT
-----------------------------------------------------

If insufficient information:

“To guide you properly, could you clarify whether this involves payment for services, a school/college issue, or a workplace matter?”`;

// ── Build context ─────────────────────────────────────────────

function buildContext(results: VectorSearchResult[]): string {
    if (results.length === 0) return "No relevant legal provisions found.";

    return results
        .map(
            (r, i) =>
                `[${i + 1}] ${r.entry.act}, ${r.entry.section} — ${r.entry.title}\n` +
                `Content: ${r.entry.content}\n` +
                `Category: ${r.entry.category}\n` +
                (r.entry.caseLaw ? `Case Law: ${r.entry.caseLaw}\n` : "") +
                `Relevance Score: ${r.score.toFixed(3)}`
        )
        .join("\n\n");
}

// ── Public API ────────────────────────────────────────────────

export interface LLMAnswerOptions {
    query: string;
    results: VectorSearchResult[];
    category: string;
    documentAnalysis?: string;
}

/**
 * Generate a natural-language legal answer using Cerebras.
 */
export async function generateAnswer(options: LLMAnswerOptions): Promise<string> {
    const { query, results, category, documentAnalysis } = options;

    if (category === "criminal") {
        return "⛔ We cannot provide guidance on criminal matters. Criminal law requires professional legal representation. Please contact a lawyer or your nearest Legal Aid office immediately.";
    }

    const context = buildContext(results);
    let userPrompt = `CONTEXT (Retrieved Legal Provisions):\n${context}\n\nUSER QUERY: ${query}`;
    if (documentAnalysis) userPrompt += `\n\n${documentAnalysis}`;
    userPrompt += `\n\nPlease provide a comprehensive, well-structured answer based on the context above. Cite specific Acts and Sections.`;

    const client = getClient();

    try {
        const response = await client.chat.completions.create({
            model: "llama3.1-8b", // Confirmed working
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: userPrompt },
            ],
            temperature: 0.2, // Low temp for grounded answers
            max_tokens: 2048,
        });

        const text = response.choices[0]?.message?.content;
        if (!text) throw new Error("Empty response from Cerebras");
        // Strip any markdown bold/italic asterisks the LLM might still produce
        return text.replace(/\*+/g, "");

    } catch (error: any) {
        // If it's a rate limit, the error message from OpenAI SDK usually includes it
        throw new Error(`Cerebras LLM failed: ${error.message}`);
    }
}

export function isLLMConfigured(): boolean {
    const key = process.env.CEREBRAS_API_KEY;
    return !!key && !key.includes("your_key");
}
