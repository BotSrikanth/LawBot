// Script to add `domain` field to every entry in legalData.ts
// Maps entries to fine-grained domains based on their id prefix and act name

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'lib', 'legalData.ts');
let content = fs.readFileSync(filePath, 'utf-8');

// Domain mapping based on id prefix
const ID_TO_DOMAIN = {
    'cp-': 'consumer',
    'rti-': 'general_civil',
    'cpc-': 'general_civil',
    'rent-': 'property',
    'lab-': 'labour',
    'fam-': 'family',
    'prop-': 'property',
    'con-': 'contract',
    'cyber-': 'criminal',
    'mv-': 'general_civil',
    'crim-': 'criminal',
    'const-': 'general_civil',
    'arb-': 'contract',
    'env-': 'nuisance',
    'edu-': 'education',
    'corp-': 'corporate',
    'rera-': 'property',
    'it-': 'general_civil',
    'pocso-': 'criminal',
    'sc-': 'family',
    'dv-': 'family',
    'hw-': 'family',
    'mw-': 'family',
    'poa-': 'general_civil',
    'neg-': 'general_civil',
    'lim-': 'general_civil',
    'tp-': 'property',
    'iea-': 'general_civil',
    'posh-': 'labour',
    'ida-': 'labour',
    'esic-': 'labour',
    'epf-': 'labour',
    'mwa-': 'labour',
    'boi-': 'labour',
    'pwa-': 'labour',
    'gra-': 'labour',
    'sa-': 'general_civil',
    'la-': 'general_civil',
};

// Also map based on act name keywords
const ACT_TO_DOMAIN = {
    'Consumer Protection': 'consumer',
    'Right to Information': 'general_civil',
    'Code of Civil Procedure': 'general_civil',
    'Model Tenancy': 'property',
    'Rent': 'property',
    'Payment of Wages': 'labour',
    'Industrial Disputes': 'labour',
    'Minimum Wages': 'labour',
    'Employees': 'labour',
    'Factories': 'labour',
    'Maternity': 'labour',
    'Gratuity': 'labour',
    'Sexual Harassment of Women at Workplace': 'labour',
    'Hindu Marriage': 'family',
    'Hindu Succession': 'family',
    'Domestic Violence': 'family',
    'Maintenance and Welfare': 'family',
    'Muslim': 'family',
    'Special Marriage': 'family',
    'Guardians and Wards': 'family',
    'Indian Contract': 'contract',
    'Specific Relief': 'contract',
    'Sale of Goods': 'contract',
    'Partnership': 'contract',
    'Arbitration': 'contract',
    'Negotiable Instruments': 'contract',
    'Indian Penal Code': 'criminal',
    'Bharatiya Nyaya': 'criminal',
    'Information Technology': 'general_civil',
    'IT Act': 'general_civil',
    'Motor Vehicles': 'general_civil',
    'Constitution of India': 'general_civil',
    'Legal Services': 'general_civil',
    'RERA': 'property',
    'Real Estate': 'property',
    'Transfer of Property': 'property',
    'Registration Act': 'property',
    'Indian Stamp': 'property',
    'Limitation': 'general_civil',
    'Indian Evidence': 'general_civil',
    'Environment': 'nuisance',
    'Noise Pollution': 'nuisance',
    'Pollution': 'nuisance',
    'Companies Act': 'corporate',
    'SEBI': 'corporate',
    'Insolvency': 'corporate',
    'Prevention of Corruption': 'criminal',
    'POCSO': 'criminal',
    'Dowry': 'family',
};

// Find all entries by matching `id: "xxx",` and `category: "xxx",` patterns
// Then insert `domain: "xxx",` after category

// Strategy: find each `category: "xxx",` line and insert domain after it
const lines = content.split('\n');
const result = [];
let currentId = '';
let currentAct = '';

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    result.push(line);

    // Track current id
    const idMatch = line.match(/id:\s*["']([^"']+)["']/);
    if (idMatch) currentId = idMatch[1];

    // Track current act
    const actMatch = line.match(/act:\s*["']([^"']+)["']/);
    if (actMatch) currentAct = actMatch[1];

    // After a category line, insert domain
    const catMatch = line.match(/(\s*)category:\s*["']([^"']+)["']/);
    if (catMatch) {
        const indent = catMatch[1];
        const existingCat = catMatch[2];

        // Determine domain
        let domain = existingCat; // default to existing category

        // Try id prefix first
        for (const [prefix, dom] of Object.entries(ID_TO_DOMAIN)) {
            if (currentId.startsWith(prefix)) {
                domain = dom;
                break;
            }
        }

        // Override with act name if more specific
        for (const [actKeyword, dom] of Object.entries(ACT_TO_DOMAIN)) {
            if (currentAct.includes(actKeyword)) {
                domain = dom;
                break;
            }
        }

        // Check if next line already has domain
        const nextLine = i + 1 < lines.length ? lines[i + 1] : '';
        if (!nextLine.includes('domain:')) {
            result.push(`${indent}domain: "${domain}",`);
        }
    }
}

const output = result.join('\n');
fs.writeFileSync(filePath, output, 'utf-8');

// Verify
const entryCount = (output.match(/domain:/g) || []).length;
console.log(`Done! Added domain field to ${entryCount} entries.`);

// Also fix category values: "civil" → more specific values
// Read once more and update categories
let updated = fs.readFileSync(filePath, 'utf-8');

// Update category: "civil" entries to match their domain where appropriate
// We need to be careful - only change category for entries that have a non-civil domain
const lines2 = updated.split('\n');
const result2 = [];
let prevDomain = '';

for (let i = 0; i < lines2.length; i++) {
    const line = lines2[i];

    // Track domain
    const domMatch = line.match(/domain:\s*["']([^"']+)["']/);
    if (domMatch) prevDomain = domMatch[1];

    // Update category: "civil" to match domain
    if (line.match(/category:\s*["']civil["']/) && prevDomain && prevDomain !== 'general_civil') {
        // The domain line comes AFTER category, so we need to look ahead
        // Actually domain was inserted AFTER category, so prevDomain is from a PREVIOUS entry
        // We need to look at the NEXT line for domain
        const nextLine = i + 1 < lines2.length ? lines2[i + 1] : '';
        const nextDomMatch = nextLine.match(/domain:\s*["']([^"']+)["']/);
        if (nextDomMatch && nextDomMatch[1] !== 'general_civil') {
            const indent = line.match(/^(\s*)/)[1];
            result2.push(`${indent}category: "${nextDomMatch[1]}",`);
            continue;
        }
    }

    result2.push(line);
}

fs.writeFileSync(filePath, result2.join('\n'), 'utf-8');
console.log("Categories updated to match domains.");
