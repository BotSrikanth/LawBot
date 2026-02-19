// ============================================================
// Types — shared type definitions for the Legal Companion app
// ============================================================

/** Query triage categories — fine-grained legal domains */
export type TriageCategory =
    | "consumer"
    | "labour"
    | "property"
    | "contract"
    | "criminal"
    | "education"
    | "family"
    | "nuisance"
    | "corporate"
    | "general_civil"
    | "out_of_scope";

/** Result returned by the triage classifier */
export interface TriageResult {
    category: TriageCategory;
    confidence: number; // 0–100
    keywords: string[];
    shouldRefer: boolean; // true for criminal or low confidence
}

/** A single citation referencing an Indian legal provision */
export interface Citation {
    act: string;        // e.g. "Consumer Protection Act, 2019"
    section: string;    // e.g. "Section 35"
    summary: string;    // two-line human-readable summary
    caseLaw?: string;   // optional case law reference
}

/** Explainability data attached to every RAG answer */
export interface Explainability {
    citations: Citation[];
    rationale: string;       // two-line reasoning
    confidenceScore: number; // 0–100
    citationCoverage: number; // 0–100 (>= 80 required)
}

/** Full RAG response returned to the client */
export interface RAGResponse {
    answer: string;
    explainability: Explainability;
    shouldRefer: boolean;
    referralReason?: string;
    proceduralSteps?: string[]; // step-by-step guidance
}

/** Draft template types */
export type DraftType = "consumer_complaint" | "legal_notice";

/** User-supplied data for draft generation */
export interface DraftData {
    type: DraftType;
    complainantName: string;
    complainantAddress: string;
    respondentName: string;
    respondentAddress: string;
    subject: string;
    facts: string;
    reliefSought: string;
    date: string;
    additionalDetails?: string;
}

/** Generated draft result */
export interface DraftResult {
    text: string;
    pdfBase64: string;
}

/** Legal aid / NALSA referral contact */
export interface ReferralInfo {
    name: string;
    type: "NALSA" | "State Legal Services" | "District Legal Services" | "Helpline";
    phone?: string;
    email?: string;
    website?: string;
    address?: string;
    state?: string;
}

/** Analytics event types */
export type AnalyticsEventType =
    | "query_classified"
    | "rag_answered"
    | "confidence_low"
    | "draft_generated"
    | "referral_triggered"
    | "pdf_downloaded"
    | "voice_input_used"
    | "language_changed";

/** A single analytics event */
export interface AnalyticsEvent {
    id: string;
    type: AnalyticsEventType;
    timestamp: string;
    metadata: Record<string, unknown>;
}

/** Supported languages */
export type Language = "en" | "hi";

/** UI translation strings */
export interface Translations {
    appTitle: string;
    tagline: string;
    disclaimer: string;
    getStarted: string;
    dashboard: string;
    askQuestion: string;
    voiceInput: string;
    submit: string;
    generating: string;
    downloadPdf: string;
    referral: string;
    settings: string;
    darkMode: string;
    language: string;
    confidence: string;
    category: string;
    steps: string;
    draftGenerator: string;
    legalNotice: string;
    consumerComplaint: string;
    back: string;
    close: string;
    accept: string;
    consentMessage: string;
    // Error & status
    somethingWentWrong: string;
    tryAgain: string;
    // Triage categories
    catConsumer: string;
    catCivil: string;
    catCriminal: string;
    catOutOfScope: string;
    catLabour: string;
    catProperty: string;
    catFamily: string;
    catEducation: string;
    catContract: string;
    catCorporate: string;
    catNuisance: string;
    catGeneralCivil: string;
    // Triage referral messages
    criminalReferralMsg: string;
    lowConfidenceReferralMsg: string;
    // Explainability
    howGenerated: string;
    citationCoverage: string;
    rationale: string;
    legalReferences: string;
    // Draft form
    yourName: string;
    yourAddress: string;
    oppositePartyName: string;
    oppositePartyAddress: string;
    subjectTitle: string;
    factsOfCase: string;
    reliefSought: string;
    additionalDetails: string;
    date: string;
    generate: string;
    generatedDraft: string;
    errorGeneratingDraft: string;
    // Footer
    quickLinks: string;
    sdgGoal: string;
    sdgTitle: string;
    sdgSubtitle: string;
    footerDisclaimer: string;
    nalsaLink: string;
    // Voice
    listening: string;
    tapToSpeak: string;
    // Landing page
    sdgBadgeText: string;
    heroDescription: string;
    freeLegalAid: string;
    featureSectionTitle: string;
    featureSectionSubtitle: string;
    featureUnderstandTitle: string;
    featureUnderstandDesc: string;
    featureStepsTitle: string;
    featureStepsDesc: string;
    featureDraftTitle: string;
    featureDraftDesc: string;
    featureAiTitle: string;
    featureAiDesc: string;
    featureSafetyTitle: string;
    featureSafetyDesc: string;
    featureMultilingualTitle: string;
    featureMultilingualDesc: string;
    // Stats
    statAwareness: string;
    statDLSA: string;
    statHelpline: string;
    statFreeAid: string;
    // Ethics
    ethicsTitle: string;
    ethicsNoReplace: string;
    ethicsNoCriminal: string;
    ethicsNoStorage: string;
    ethicsAlwaysRefer: string;
    // CTA
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
    // Dashboard
    dashboardSubtitle: string;
    criminalMatterDetected: string;
    criminalMatterDescription: string;
    legalInformation: string;
    askAnotherQuestion: string;
    // Referral page
    referralSubtitle: string;
    nalsaHelplineTitle: string;
    nalsaHelplineAvailability: string;
    allFilter: string;
    loadingContacts: string;
    noContactsFound: string;
    // Settings
    chooseLanguage: string;
    toggleTheme: string;
    dataPrivacy: string;
    dataPrivacyDesc: string;
    purgeSessionData: string;
    purgeSuccess: string;
    aboutTitle: string;
    aboutDescription: string;
    // Draft page
    draftSubtitle: string;
    draftImportantNotice: string;
    important: string;
    // Disclaimer modal
    legalInfoNavigator: string;
    disclaimerModalBody: string;
    privacyNote: string;
}

/** A single legal knowledge entry used by the mock vector DB */
export interface LegalKnowledgeEntry {
    id: string;
    act: string;
    section: string;
    title: string;
    content: string;
    keywords: string[];
    category: TriageCategory;
    domain: string; // fine-grained domain tag for filtering
    caseLaw?: string;
}
