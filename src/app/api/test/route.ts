import { NextResponse } from "next/server";
import OpenAI from "openai";

export const dynamic = 'force-dynamic';

export async function GET() {
    const results = [];
    const cerebrasKey = process.env.CEREBRAS_API_KEY;

    // Test Cerebras
    if (cerebrasKey && !cerebrasKey.includes("your_key")) {
        const client = new OpenAI({ apiKey: cerebrasKey, baseURL: "https://api.cerebras.ai/v1" });
        try {
            const response = await client.chat.completions.create({
                model: "llama3.1-8b",
                messages: [{ role: "user", content: "Hello, reply 'OK'" }],
            });
            results.push({ provider: "Cerebras", model: "llama3.1-8b", status: "success", response: response.choices[0].message.content });
        } catch (error: any) {
            results.push({ provider: "Cerebras", model: "llama3.1-8b", status: "failed", error: error.message });
        }
    } else {
        results.push({ provider: "Cerebras", status: "skipped", error: "Key missing or placeholder" });
    }

    const anySuccess = results.some(r => r.status === "success");

    return NextResponse.json({
        success: anySuccess,
        results,
        keys: {
            cerebras: (cerebrasKey && !cerebrasKey.includes("your_key")) ? "Present" : "Missing/Placeholder"
        }
    });
}
