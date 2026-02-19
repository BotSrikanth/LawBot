const OpenAI = require("openai");
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env.local');
let apiKey = '';
try {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/CEREBRAS_API_KEY=(.*)/);
    if (match) apiKey = match[1].trim();
} catch (e) {
    console.error("Could not read .env.local");
    process.exit(1);
}

const client = new OpenAI({
    apiKey,
    baseURL: "https://api.cerebras.ai/v1",
});

const models = ["llama3.1-70b", "llama-3.1-70b", "llama3.1-8b", "llama-3.3-70b"];

async function run() {
    console.log("Testing Models with Key:", apiKey.substring(0, 8) + "...");
    for (const model of models) {
        process.stdout.write(`Testing ${model}... `);
        try {
            const response = await client.chat.completions.create({
                model: model,
                messages: [{ role: "user", content: "hi" }],
            });
            console.log(`✅ SUCCESS`);
        } catch (error) {
            console.log(`❌ FAILED: ${error.status || error.message}`);
        }
    }
}

run();
