// Fix remaining "civil" values in legalData.ts
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'lib', 'legalData.ts');
let content = fs.readFileSync(filePath, 'utf-8');

// Replace category: "civil" with category: "general_civil"  
content = content.replace(/category: "civil"/g, 'category: "general_civil"');

// Replace domain: "civil" with domain: "general_civil"
content = content.replace(/domain: "civil"/g, 'domain: "general_civil"');

fs.writeFileSync(filePath, content, 'utf-8');

const remaining = (content.match(/"civil"/g) || []).length;
console.log(`Fixed. Remaining "civil" occurrences (should be only in keywords): ${remaining}`);
