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

if (!apiKey || apiKey.includes("your_key")) {
    console.error("CEREBRAS_API_KEY not set properly.");
    process.exit(1);
}

console.log(`Using Key: ${apiKey.substring(0, 10)}...`);

const client = new OpenAI({
    apiKey,
    baseURL: "https://api.cerebras.ai/v1",
});

async function listModels() {
    try {
        console.log("Fetching models...");
        const list = await client.models.list();
        console.log("\nAvailable Models:");
        list.data.forEach(m => console.log(`- ${m.id}`));
    } catch (error) {
        console.error("Error listing models:", error.message);
        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", error.response.data);
        }
    }
}

listModels();
