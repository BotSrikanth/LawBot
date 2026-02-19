// ============================================================
// Draft Generator — templates for consumer complaints and
// legal notices with jsPDF export.
// ============================================================

import { DraftData, DraftResult } from "@/types";

/** Generate the text body of a consumer complaint */
function consumerComplaintText(d: DraftData): string {
    return `BEFORE THE DISTRICT CONSUMER DISPUTES REDRESSAL COMMISSION
[Jurisdiction as applicable]

CONSUMER COMPLAINT NO. _____ / ${new Date().getFullYear()}

IN THE MATTER OF:

${d.complainantName}
${d.complainantAddress}
                                                    ... Complainant

VERSUS

${d.respondentName}
${d.respondentAddress}
                                                    ... Opposite Party

SUBJECT: ${d.subject}

COMPLAINT UNDER SECTION 35 OF THE CONSUMER PROTECTION ACT, 2019

RESPECTFULLY SHOWETH:

1. That the Complainant is a consumer as defined under Section 2(7) of the Consumer Protection Act, 2019.

2. FACTS OF THE CASE:
${d.facts}

3. That the Complainant has made repeated attempts to resolve the issue with the Opposite Party but without success.

${d.additionalDetails ? `4. ADDITIONAL DETAILS:\n${d.additionalDetails}\n` : ""}
RELIEF SOUGHT:
The Complainant most respectfully prays that this Hon'ble Commission may be pleased to:
${d.reliefSought}

VERIFICATION:
I, ${d.complainantName}, do hereby verify that the contents of this complaint are true and correct to the best of my knowledge and belief.

Date: ${d.date}
Place: _______________

                                                    ${d.complainantName}
                                                    (Complainant)
`;
}

/** Generate the text body of a legal notice */
function legalNoticeText(d: DraftData): string {
    return `LEGAL NOTICE
Under Section 80 of the Code of Civil Procedure, 1908
& Consumer Protection Act, 2019

Date: ${d.date}

TO,
${d.respondentName}
${d.respondentAddress}

FROM,
${d.complainantName}
${d.complainantAddress}

SUBJECT: ${d.subject}

Sir/Madam,

Under instructions from and on behalf of my client, ${d.complainantName}, I do hereby serve upon you the following Legal Notice:

1. That my client states the following facts:
${d.facts}

${d.additionalDetails ? `2. Additional Details:\n${d.additionalDetails}\n` : ""}
3. DEMAND / RELIEF SOUGHT:
${d.reliefSought}

4. That if you fail to comply with the above demands within 15 (fifteen) days from the receipt of this notice, my client shall be constrained to initiate appropriate legal proceedings against you in a court of competent jurisdiction, at your risk and cost.

5. A copy of this notice is retained in my office for record and further reference.

Yours faithfully,

${d.complainantName}
Date: ${d.date}
`;
}

/**
 * Generate a draft (text + PDF) from user-supplied form data.
 * PDF generation uses jsPDF (called client-side; server returns text only).
 */
export function generateDraft(data: DraftData): DraftResult {
    const text =
        data.type === "consumer_complaint"
            ? consumerComplaintText(data)
            : legalNoticeText(data);

    // PDF generation happens on the client side (jsPDF is browser-only).
    // Server returns the text; the client generates the PDF.
    return { text, pdfBase64: "" };
}
