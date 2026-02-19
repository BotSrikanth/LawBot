// ============================================================
// RAG Engine — Domain-Aware Retrieval-Augmented Generation
//
// Pipeline:
// 1. Domain-partitioned hybrid search (filtered by triage domain)
// 2. Domain alignment validation (discard cross-domain results)
// 3. Cross-domain rejection (abort if top results are scattered)
// 4. Confidence scoring (similarity × 70 + alignment × 30)
// 5. LLM answer generation via Cerebras (always called when available)
// 6. Explainability & referral logic
// ============================================================

import { RAGResponse, Citation, Explainability } from "@/types";
import { vectorSearch, citationCoverage, VectorSearchResult } from "./vectorDb";
import { generateAnswer, isLLMConfigured } from "./llm";
import { analyzeDocument, formatAnalysisForLLM, DocumentAnalysis } from "./documentAnalyzer";

// ── Domain display names ─────────────────────────────────────

const DOMAIN_LABELS: Record<string, string> = {
    consumer: "Consumer Law",
    labour: "Labour / Employment Law",
    property: "Property Law",
    contract: "Contract Law",
    criminal: "Criminal Law",
    education: "Education Law",
    family: "Family Law",
    nuisance: "Nuisance / Local Dispute",
    corporate: "Corporate Law",
    general_civil: "General Civil Law",
    out_of_scope: "General",
};

const DOMAIN_LABELS_HI: Record<string, string> = {
    consumer: "उपभोक्ता कानून (Consumer Law)",
    labour: "श्रम / रोजगार कानून (Labour Law)",
    property: "संपत्ति कानून (Property Law)",
    contract: "अनुबंध कानून (Contract Law)",
    criminal: "आपराधिक कानून (Criminal Law)",
    education: "शिक्षा कानून (Education Law)",
    family: "पारिवारिक कानून (Family Law)",
    nuisance: "उपद्रव / स्थानीय विवाद (Nuisance)",
    corporate: "कॉर्पोरेट कानून (Corporate Law)",
    general_civil: "सामान्य नागरिक कानून (Civil Law)",
    out_of_scope: "सामान्य (General)",
};

// ── Build domain-specific procedural steps ────────────────────

function buildProceduralSteps(category: string, language: "en" | "hi" = "en"): string[] {
    if (language === "hi") {
        switch (category) {
            case "consumer":
                return [
                    "चरण 1: सभी दस्तावेज़ एकत्र करें — बिल, रसीदें, वारंटी कार्ड, और विक्रेता या सेवा प्रदाता के साथ कोई भी लिखित संचार।",
                    "चरण 2: पंजीकृत डाक के माध्यम से विपक्षी को लिखित शिकायत या कानूनी नोटिस भेजें और उनकी प्रतिक्रिया के लिए 15-30 दिनों तक प्रतीक्षा करें।",
                    "चरण 3: यदि समाधान नहीं होता है, तो उचित उपभोक्ता आयोग में शिकायत दर्ज करें — जिला (1 करोड़ तक), राज्य (1-10 करोड़), या राष्ट्रीय (10 करोड़ से ऊपर)। आप edaakhil.nic.in पर ऑनलाइन फाइल कर सकते हैं।",
                    "चरण 4: सभी सबूत और हलफनामा संलग्न करें, निर्धारित शुल्क का भुगतान करें, और सुनवाई में भाग लें। आयोग रिफंड, प्रतिस्थापन या मुआवजे का आदेश दे सकता है।",
                ];
            case "labour":
                return [
                    "चरण 1: सभी रोजगार दस्तावेज़ एकत्र करें — नियुक्ति पत्र, वेतन पर्ची, त्यागपत्र, एचआर/नियोक्ता के साथ संचार, और वेतन इतिहास दिखाने वाले बैंक विवरण।",
                    "चरण 2: अपने जिले में श्रम आयुक्त या उचित श्रम प्राधिकरण के पास लिखित शिकायत दर्ज करें। पीएफ से संबंधित मुद्दों के लिए आप ईपीएफओ से भी संपर्क कर सकते हैं।",
                    "चरण 3: यदि समाधान नहीं होता है, तो औद्योगिक न्यायाधिकरण या श्रम न्यायालय के समक्ष मामला दर्ज करें। वेतन विवादों के लिए, वेतन भुगतान अधिनियम के तहत प्राधिकरण से संपर्क करें।",
                    "चरण 4: आप प्रतिनिधित्व के लिए NALSA या अपने जिला कानूनी सेवा प्राधिकरण से मुफ्त कानूनी सहायता भी ले सकते हैं।",
                ];
            case "property":
                return [
                    "चरण 1: सभी संपत्ति दस्तावेज़ एकत्र करें — टाइटल डीड, बिक्री समझौता, म्यूटेशन रिकॉर्ड, कर रसीदें, और विपक्षी के साथ संचार।",
                    "चरण 2: बिल्डर/RERA विवादों के लिए, राज्य RERA प्राधिकरण में शिकायत दर्ज करें। भूमि विवादों के लिए, उप-पंजीयक कार्यालय में रिकॉर्ड सत्यापित करें।",
                    "चरण 3: किराएदार/मकान मालिक के मुद्दों के लिए, रेंट कंट्रोलर या सिविल कोर्ट से संपर्क करें। अतिक्रमण के लिए, निषेधज्ञा (injunction) के लिए मुकदमा दायर करें।",
                    "चरण 4: तेजी से समाधान के लिए मध्यस्थता या लोक अदालत पर विचार करें। जटिल मामलों के लिए, संपत्ति वकील से परामर्श करें।",
                ];
            case "family":
                return [
                    "चरण 1: सभी प्रासंगिक दस्तावेज़ एकत्र करें — विवाह प्रमाण पत्र, वित्तीय रिकॉर्ड, संचार के सबूत, और कोई भी मौजूदा अदालती आदेश।",
                    "चरण 2: घरेलू हिंसा के लिए, निकटतम पुलिस स्टेशन में घरेलू हिंसा से महिलाओं का संरक्षण अधिनियम के तहत शिकायत दर्ज करें या संरक्षण अधिकारी से संपर्क करें।",
                    "चरण 3: भरण-पोषण, तलाक, या हिरासत मामलों के लिए, उचित पारिवारिक न्यायालय में याचिका दायर करें।",
                    "चरण 4: विशेष रूप से महिलाओं, बच्चों और वरिष्ठ नागरिकों के लिए NALSA के माध्यम से मुफ्त कानूनी सहायता उपलब्ध है।",
                ];
            case "education":
                return [
                    "चरण 1: मुद्दे का दस्तावेजीकरण करें — मार्कशीट, शुल्क रसीदें, स्कूल/कॉलेज के साथ संचार, और पहले से दर्ज की गई कोई भी लिखित शिकायत की प्रतियां एकत्र करें।",
                    "चरण 2: पहले संस्था के आंतरिक शिकायत प्रकोष्ठ से संपर्क करें। एक लिखित शिकायत दर्ज करें और अपने रिकॉर्ड के लिए एक प्रति रखें।",
                    "चरण 3: यदि समाधान नहीं होता है, तो संबंधित शिक्षा प्राधिकरण (विश्वविद्यालयों के लिए UGC, तकनीकी संस्थानों के लिए AICTE, स्कूलों के लिए राज्य शिक्षा विभाग) को मामला बढ़ाएं।",
                    "चरण 4: रैगिंग जैसे गंभीर मुद्दों के लिए, एंटी-रैगिंग सेल से संपर्क करें या FIR दर्ज करें। शुल्क विवादों के लिए, उपभोक्ता फोरम पर विचार करें।",
                ];
            case "contract":
                return [
                    "चरण 1: मूल समझौता, सभी संचार, भुगतान रिकॉर्ड, और विपक्षी द्वारा उल्लंघन के सबूत एकत्र करें।",
                    "चरण 2: धारा 80 CPC (यदि लागू हो) के तहत एक कानूनी नोटिस भेजें जिसमें उचित समय के भीतर प्रदर्शन या हर्जाने की मांग की गई हो।",
                    "चरण 3: यदि समाधान नहीं होता है, तो क्षेत्राधिकार वाले सिविल कोर्ट में विशिष्ट प्रदर्शन या हर्जाने के लिए मुकदमा दायर करें, या यदि अनुबंध में मध्यस्थता, खंड है तो मध्यस्थता शुरू करें।",
                    "चरण 4: तेजी से समाधान के लिए लोक अदालत या मध्यस्थता पर विचार करें, खासकर 1 करोड़ से कम के विवादों के लिए।",
                ];
            case "nuisance":
                return [
                    "चरण 1: उपद्रव का दस्तावेजीकरण करें — तस्वीरें, वीडियो, शोर रिकॉर्डिंग, और अपराधी पक्ष को कोई भी लिखित शिकायत।",
                    "चरण 2: स्थानीय नगरपालिका अधिकारियों या प्रदूषण नियंत्रण बोर्ड (शोर/पर्यावरण मुद्दों के लिए) के पास लिखित शिकायत दर्ज करें।",
                    "चरण 3: यदि समाधान नहीं होता है, तो निषेधज्ञा के लिए सिविल मुकदमा दायर करें या सार्वजनिक उपद्रव के लिए धारा 133 CrPC के तहत मजिस्ट्रेट से संपर्क करें।",
                ];
            default:
                return [
                    "चरण 1: अपने कानूनी मुद्दे की प्रकृति की पहचान करें और सभी प्रासंगिक दस्तावेज़ और सबूत एकत्र करें।",
                    "चरण 2: कानूनी सहायता वकील (NALSA के माध्यम से मुफ्त उपलब्ध) से परामर्श करें या अपने निकटतम जिला कानूनी सेवा प्राधिकरण पर जाएं।",
                    "चरण 3: कानूनी सलाह के आधार पर, संबंधित प्राधिकरण के पास उचित आवेदन, शिकायत, या मुकदमा दायर करें।",
                ];
        }
    }

    switch (category) {
        case "consumer":
            return [
                "Step 1: Gather all documents — bills, receipts, warranty cards, and any written communication with the seller or service provider.",
                "Step 2: Send a written complaint or legal notice to the opposite party via registered post and wait 15-30 days for their response.",
                "Step 3: If unresolved, file a complaint at the appropriate Consumer Commission — District (up to 1 crore), State (1-10 crore), or National (above 10 crore). You can file online at edaakhil.nic.in.",
                "Step 4: Attach all evidence and affidavit, pay the prescribed fee, and attend hearings. The Commission may order refund, replacement, or compensation.",
            ];
        case "labour":
            return [
                "Step 1: Gather all employment documents — appointment letter, salary slips, resignation letter, communication with HR/employer, and bank statements showing salary history.",
                "Step 2: File a written complaint with the Labour Commissioner or appropriate labour authority in your district. You may also approach the EPFO for PF-related issues.",
                "Step 3: If unresolved, file a case before the Industrial Tribunal or Labour Court. For wage disputes, approach the authority under the Payment of Wages Act.",
                "Step 4: You can also seek free legal aid from NALSA or your District Legal Services Authority for representation.",
            ];
        case "property":
            return [
                "Step 1: Gather all property documents — title deed, sale agreement, mutation records, tax receipts, and communication with the opposite party.",
                "Step 2: For builder/RERA disputes, file a complaint with the state RERA authority. For land disputes, verify records at the Sub-Registrar office.",
                "Step 3: For tenant/landlord issues, approach the Rent Controller or civil court. For encroachment, file a suit for injunction.",
                "Step 4: Consider mediation or Lok Adalat for faster resolution. For complex cases, consult a property lawyer.",
            ];
        case "family":
            return [
                "Step 1: Gather all relevant documents — marriage certificate, financial records, communication evidence, and any existing court orders.",
                "Step 2: For domestic violence, file a complaint under the Protection of Women from Domestic Violence Act at the nearest police station or approach the Protection Officer.",
                "Step 3: For maintenance, divorce, or custody matters, file a petition in the appropriate Family Court.",
                "Step 4: Free legal aid is available through NALSA, especially for women, children, and senior citizens.",
            ];
        case "education":
            return [
                "Step 1: Document the issue — gather copies of marksheets, fee receipts, communication with school/college, and any written complaints already filed.",
                "Step 2: Approach the institution's internal grievance cell first. File a written complaint and keep a copy for your records.",
                "Step 3: If unresolved, escalate to the relevant education authority (UGC for universities, AICTE for technical institutions, state education department for schools).",
                "Step 4: For serious issues like ragging, approach the Anti-Ragging Cell or file an FIR. For fee disputes, consider the Consumer Forum.",
            ];
        case "contract":
            return [
                "Step 1: Gather the original agreement, all communications, payment records, and evidence of breach by the opposite party.",
                "Step 2: Send a legal notice under Section 80 CPC (if applicable) demanding performance or damages within a reasonable time.",
                "Step 3: If unresolved, file a suit for specific performance or damages in the civil court with jurisdiction, or initiate arbitration if the contract has an arbitration clause.",
                "Step 4: Consider Lok Adalat or mediation for faster resolution, especially for disputes under 1 crore.",
            ];
        case "nuisance":
            return [
                "Step 1: Document the nuisance — photos, videos, noise recordings, and any written complaints to the offending party.",
                "Step 2: File a written complaint with local municipal authorities or the Pollution Control Board (for noise/environmental issues).",
                "Step 3: If unresolved, file a civil suit for injunction or approach the Magistrate under Section 133 CrPC for public nuisance.",
            ];
        default:
            return [
                "Step 1: Identify the nature of your legal issue and gather all relevant documents and evidence.",
                "Step 2: Consult a legal aid lawyer (available free via NALSA) or visit your nearest District Legal Services Authority.",
                "Step 3: Based on legal advice, file the appropriate application, complaint, or suit with the relevant authority.",
            ];
    }
}

// ── Domain alignment validation ───────────────────────────────

/** Calculate what fraction of results align with the classified domain */
function calculateDomainAlignment(results: VectorSearchResult[], domain: string): number {
    if (results.length === 0 || !domain || domain === "out_of_scope") return 1;
    const aligned = results.filter((r) => r.domainAligned).length;
    return aligned / results.length;
}

/** Check if top results are scattered across unrelated domains */
function detectCrossDomainScatter(results: VectorSearchResult[]): { scattered: boolean; domains: string[] } {
    if (results.length < 3) return { scattered: false, domains: [] };
    const top3 = results.slice(0, 3);
    const uniqueDomains = [...new Set(top3.map((r) => r.entry.domain))];
    return {
        scattered: uniqueDomains.length >= 3,
        domains: uniqueDomains,
    };
}

// ── Template-based fallback answer ────────────────────────────

function composeTemplateAnswer(
    results: VectorSearchResult[],
    domain: string,
    docAnalysis?: DocumentAnalysis,
    errorReason?: string
): string {
    if (results.length === 0 && !docAnalysis) {
        const domainLabel = DOMAIN_LABELS[domain] || "legal";
        let noResultsAnswer = `This appears to be a ${domainLabel} issue. However, the knowledge base does not contain sufficient relevant provisions for this specific query. Please consult a qualified lawyer or contact NALSA (National Legal Services Authority) for free legal aid.`;
        if (errorReason) {
            noResultsAnswer = `Note: AI generation is currently unavailable (${errorReason}). ${noResultsAnswer}`;
        }
        return noResultsAnswer;
    }

    let answer = "";

    if (errorReason) {
        answer += `Note: AI generation is currently unavailable (${errorReason}). Displaying retrieved legal provisions directly.\n\n`;
    }

    // Document analysis section
    if (docAnalysis) {
        answer += `Document Analysis: ${docAnalysis.documentName}\n`;
        answer += `Analysed ${docAnalysis.totalCharacters.toLocaleString()} characters across ${docAnalysis.totalChunks} sections.\n`;
        answer += `Average legal relevance: ${(docAnalysis.averageRelevance * 100).toFixed(0)}%\n\n`;

        const relevantChunks = docAnalysis.chunks.filter((c) => c.bestScore >= 0.15);
        if (relevantChunks.length > 0) {
            answer += `Section-by-section findings:\n`;
            for (const ca of relevantChunks.slice(0, 5)) {
                answer += `- Section ${ca.chunk.index + 1}: ${ca.summary}\n`;
            }
            answer += `\n`;
        }
    }

    if (results.length > 0) {
        const topResult = results[0];
        const supporting = results.slice(1, 3);

        answer += `Based on Indian law, here is the relevant information:\n\n`;
        answer += `${topResult.entry.title} (${topResult.entry.act}, ${topResult.entry.section})\n`;
        answer += `${topResult.entry.content}\n`;

        if (supporting.length > 0) {
            answer += `\nAdditional relevant provisions:\n`;
            for (const s of supporting) {
                answer += `- ${s.entry.title} (${s.entry.act}, ${s.entry.section}): ${s.entry.content}\n`;
            }
        }
    } else if (docAnalysis) {
        answer += `We reviewed your document but could not find specific matching legal provisions in our knowledge base. `;
        answer += `Please consult a legal professional for a detailed review.\n`;
    }

    answer += `\nThis information is for general awareness only and does not constitute legal advice. Please consult a qualified lawyer for case-specific guidance.`;

    return answer;
}

/**
 * Run the full domain-aware RAG pipeline:
 *
 * 1. Deep document analysis (if uploaded)
 * 2. Domain-partitioned hybrid search
 * 3. Domain alignment validation
 * 4. Cross-domain scatter detection
 * 5. Confidence scoring (similarity × 70 + alignment × 30)
 * 6. Pre-generation gate (skip LLM if weak retrieval)
 * 7. LLM answer generation via Cerebras
 * 8. Explainability & referral logic
 */
export async function runRAG(
    query: string,
    category: string,
    documentContent?: string,
    documentName?: string,
    language: "en" | "hi" = "en"
): Promise<RAGResponse> {
    const domainLabel = language === "hi"
        ? (DOMAIN_LABELS_HI[category] || "सामान्य (General)")
        : (DOMAIN_LABELS[category] || "General");

    // ── 1. Deep document analysis (if uploaded) ───────────────
    let docAnalysis: DocumentAnalysis | undefined;
    if (documentContent && documentName) {
        docAnalysis = await analyzeDocument(documentContent, documentName);
    }

    // ── 2. Domain-partitioned vector search ───────────────────
    const results = await vectorSearch(query, 5, category);

    // ── 3. Merge with document provisions ─────────────────────
    let mergedResults = [...results];
    if (docAnalysis) {
        const existingIds = new Set(results.map((r) => r.entry.id));
        for (const dp of docAnalysis.topProvisions) {
            if (!existingIds.has(dp.entry.id)) {
                mergedResults.push({ ...dp, domainAligned: dp.entry.domain === category });
                existingIds.add(dp.entry.id);
            }
        }
        mergedResults.sort((a, b) => b.score - a.score);
        mergedResults = mergedResults.slice(0, 8);
    }

    // ── 4. Domain alignment validation ────────────────────────
    const domainAlignmentScore = calculateDomainAlignment(mergedResults, category);

    // Filter out non-aligned results if we have aligned ones
    const alignedResults = mergedResults.filter((r) => r.domainAligned);
    if (alignedResults.length > 0) {
        mergedResults = alignedResults;
    }

    // ── 5. Cross-domain scatter detection ─────────────────────
    const scatterCheck = detectCrossDomainScatter(mergedResults);

    // ── 6. Confidence scoring ─────────────────────────────────
    const topScore = mergedResults.length > 0 ? mergedResults[0].score : 0;
    const docBoost = docAnalysis ? Math.round(docAnalysis.averageRelevance * 10) : 0;
    const confidenceScore = Math.min(
        95,
        Math.round(topScore * 100 * 0.7 + domainAlignmentScore * 100 * 0.3) + docBoost
    );
    const coverage = citationCoverage(mergedResults);

    // ── 7. Citations ──────────────────────────────────────────
    const citations: Citation[] = mergedResults.slice(0, 5).map((r) => ({
        act: r.entry.act,
        section: r.entry.section,
        summary: r.entry.content.substring(0, 120) + "...",
        caseLaw: r.entry.caseLaw,
    }));

    // ── 8. Generate answer (always use LLM when available) ─────
    let answer: string;
    let usedLLM = false;

    if (category === "criminal") {
        // Criminal refusal
        answer = language === "hi"
            ? "यह मुद्दा आपराधिक कानून से संबंधित है, जिसके लिए पेशेवर कानूनी प्रतिनिधित्व की आवश्यकता है। हम विशिष्ट मार्गदर्शन प्रदान नहीं कर सकते। कृपया तुरंत किसी योग्य वकील या अपने निकटतम कानूनी सेवा प्राधिकरण (NALSA) से संपर्क करें।"
            : "This issue involves criminal law, which requires professional legal representation. I cannot provide specific guidance. Please contact a qualified lawyer or your nearest Legal Services Authority (NALSA) immediately.";
    } else if (scatterCheck.scattered) {
        // Cross-domain rejection — ask for clarification
        const scatteredDomains = scatterCheck.domains.map((d) => (language === "hi" ? DOMAIN_LABELS_HI[d] : DOMAIN_LABELS[d]) || d).join(", ");
        answer = language === "hi"
            ? `आपकी क्वेरी कई कानूनी डोमेनों को छूती है (${scatteredDomains})। सटीक मार्गदर्शन प्रदान करने के लिए, क्या आप स्पष्ट कर सकते हैं कि आपको किस विशिष्ट पहलू में मदद चाहिए?`
            : `Your query touches multiple legal domains (${scatteredDomains}). To provide accurate guidance, could you clarify the specific aspect you need help with? For example, is this primarily about ${scatteredDomains.split(", ")[0]}?`;
    } else if (isLLMConfigured()) {
        // Always call LLM when configured — let it reason with whatever context we have
        try {
            answer = await generateAnswer({
                query,
                results: mergedResults,
                category,
                documentAnalysis: docAnalysis ? formatAnalysisForLLM(docAnalysis) : undefined,
            }, language);
            usedLLM = true;
        } catch (err) {
            const errMsg = err instanceof Error ? err.message : String(err);
            console.error(`[RAG] LLM FAILED: ${errMsg} — falling back to template.`);

            let reason = "Service Unavailable";
            if (errMsg.includes("429") || errMsg.toLowerCase().includes("rate limit") || errMsg.includes("quota")) {
                reason = "Rate Limit Exceeded";
            } else if (errMsg.includes("404") || errMsg.includes("not found")) {
                reason = "Model Not Found";
            } else if (errMsg.includes("503") || errMsg.includes("overloaded")) {
                reason = "Model Overloaded";
            }

            answer = composeTemplateAnswer(mergedResults, category, docAnalysis, reason);
        }
    } else {
        answer = composeTemplateAnswer(mergedResults, category, docAnalysis);
    }

    // ── 9. Explainability ─────────────────────────────────────
    const docInfo = docAnalysis
        ? ` Document "${docAnalysis.documentName}" was chunked into ${docAnalysis.totalChunks} sections and cross-referenced (avg relevance: ${(docAnalysis.averageRelevance * 100).toFixed(0)}%, ${docAnalysis.topProvisions.length} unique provisions found).`
        : "";

    let rationale = "";
    if (language === "hi") {
        rationale = mergedResults.length > 0
            ? `${usedLLM ? "Law AI" : "Template"} का उत्तर ${mergedResults[0].entry.act}, ${mergedResults[0].entry.section} पर आधारित है। डोमेन: ${domainLabel} (संरेखण: ${(domainAlignmentScore * 100).toFixed(0)}%)। हाइब्रिड खोज में ${mergedResults.length} प्रावधान मिले (सिमेंटिक: ${mergedResults[0].cosineScore.toFixed(3)}, कीवर्ड: ${mergedResults[0].keywordScore.toFixed(3)}, संयुक्त: ${topScore.toFixed(3)})। उद्धरण कवरेज: ${coverage}%।${docInfo}`
            : docAnalysis
                ? `दस्तावेज़ "${docAnalysis.documentName}" का विश्लेषण किया गया (${docAnalysis.totalChunks} खंड) लेकिन कोई मजबूत ${domainLabel} प्रावधान नहीं मिले।`
                : `ज्ञान आधार में कोई मिलान ${domainLabel} प्रावधान नहीं मिले।`;
    } else {
        rationale = mergedResults.length > 0
            ? `${usedLLM ? "Law AI" : "Template"} answer grounded in ${mergedResults[0].entry.act}, ${mergedResults[0].entry.section}. Domain: ${domainLabel} (alignment: ${(domainAlignmentScore * 100).toFixed(0)}%). Hybrid search matched ${mergedResults.length} provisions (semantic: ${mergedResults[0].cosineScore.toFixed(3)}, keyword: ${mergedResults[0].keywordScore.toFixed(3)}, combined: ${topScore.toFixed(3)}). Citation coverage: ${coverage}%.${docInfo}`
            : docAnalysis
                ? `Document "${docAnalysis.documentName}" was analysed (${docAnalysis.totalChunks} sections) but no strongly matching ${domainLabel} provisions were found.`
                : `No matching ${domainLabel} provisions were found in the knowledge base.`;
    }

    const explainability: Explainability = {
        citations,
        rationale,
        confidenceScore,
        citationCoverage: coverage,
    };

    // ── 10. Referral decision ─────────────────────────────────
    const shouldRefer =
        category === "criminal" || confidenceScore < 50 || coverage < 40 || scatterCheck.scattered;

    let referralReason: string | undefined;

    if (language === "hi") {
        if (category === "criminal") {
            referralReason = "आपराधिक मामलों में पेशेवर कानूनी प्रतिनिधित्व की आवश्यकता होती है। हम आपराधिक मामलों पर मार्गदर्शन प्रदान नहीं कर सकते।";
        } else if (scatterCheck.scattered) {
            referralReason = "आपकी क्वेरी कई कानूनी डोमेनों तक फैली हुई है। एक योग्य वकील व्यापक मार्गदर्शन प्रदान कर सकता है।";
        } else if (confidenceScore < 50) {
            referralReason = `${domainLabel} के लिए हमारे उत्तर में आत्मविश्वास आवश्यक सीमा से कम है। हम कानूनी पेशेवर से परामर्श करने की सलाह देते हैं।`;
        } else if (coverage < 40) {
            referralReason = "उद्धरण कवरेज अपर्याप्त है। कृपया अधिक सटीक मार्गदर्शन के लिए कानूनी पेशेवर से परामर्श करें।";
        }
    } else {
        // English reasons
        if (category === "criminal") {
            referralReason = "Criminal matters require professional legal representation. We cannot provide guidance on criminal cases.";
        } else if (scatterCheck.scattered) {
            referralReason = "Your query spans multiple legal domains. A qualified lawyer can provide comprehensive guidance.";
        } else if (confidenceScore < 50) {
            referralReason = `Our confidence in this answer is below the required threshold for ${domainLabel}. We recommend consulting a legal professional.`;
        } else if (coverage < 40) {
            referralReason = "Citation coverage is insufficient. Please consult a legal professional for more accurate guidance.";
        }
    }

    return {
        answer,
        explainability,
        shouldRefer,
        referralReason,
        proceduralSteps: category !== "criminal" ? buildProceduralSteps(category, language) : undefined,
    };
}
