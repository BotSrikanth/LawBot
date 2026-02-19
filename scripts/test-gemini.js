const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');

// Read API key manually
const envPath = path.join(__dirname, '..', '.env.local');
let apiKey = '';
try {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/GEMINI_API_KEY=(.*)/);
    if (match) apiKey = match[1].trim();
} catch (e) {
    console.error("Could not read .env.local:", e.message);
    process.exit(1);
}

if (!apiKey) {
    console.error("API Key not found in .env.local");
    process.exit(1);
}

console.log(`Testing API Key: ${apiKey.substring(0, 8)}...`);

async function run() {
    const genAI = new GoogleGenerativeAI(apiKey);
    const models = ["gemini-1.5-flash", "gemini-2.0-flash-lite", "gemini-pro"];

    for (const name of models) {
        console.log(`\nModel: ${name}`);
        try {
            const model = genAI.getGenerativeModel({ model: name });
            const result = await model.generateContent("Hello");
            console.log(`✅ SUCCESS: ${result.response.text().trim()}`);
        } catch (e) {
            console.log(`❌ ERROR: ${e.message.split('\n')[0]}`);
        }
    }
}

run();
