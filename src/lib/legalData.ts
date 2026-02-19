// ============================================================
// Legal Data — structured Indian legal provisions for the
// vector database. Comprehensive coverage across Consumer,
// Civil, RTI, Labour, Family, Property, Contract, Cyber,
// Motor Vehicle, Rent, and Criminal law.
// ============================================================

import { LegalKnowledgeEntry } from "@/types";

export const legalKnowledgeBase: LegalKnowledgeEntry[] = [
    // ══════════════════════════════════════════════════════════
    // ── CONSUMER PROTECTION ──────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "cp-1",
        act: "Consumer Protection Act, 2019",
        section: "Section 2(7)",
        title: "Definition of Consumer",
        content:
            "A consumer is any person who buys goods or avails services for consideration. It includes offline and online transactions through electronic means, teleshopping, direct selling, or multi-level marketing.",
        keywords: ["consumer", "definition", "buyer", "goods", "services", "online", "purchase"],
        category: "consumer",
        domain: "consumer",
        caseLaw: "Lucknow Development Authority v. M.K. Gupta (1994)",
    },
    {
        id: "cp-2",
        act: "Consumer Protection Act, 2019",
        section: "Section 35",
        title: "Filing a Consumer Complaint",
        content:
            "A complaint may be filed by a consumer, any voluntary consumer association, the Central or State Government, or legal heirs. Complaints can be filed online or offline. District Commission handles claims up to ₹1 crore.",
        keywords: ["complaint", "file", "filing", "district", "commission", "claim", "how to", "procedure"],
        category: "consumer",
        domain: "consumer",
        caseLaw: "Indian Medical Association v. V.P. Shantha (1995)",
    },
    {
        id: "cp-3",
        act: "Consumer Protection Act, 2019",
        section: "Section 18",
        title: "Consumer Disputes Redressal Commission",
        content:
            "District Commission (up to ₹1 crore), State Commission (₹1–10 crore), National Commission (above ₹10 crore). Appeals can go up the hierarchy within 45 days of the order.",
        keywords: ["commission", "district", "state", "national", "jurisdiction", "appeal", "amount", "crore"],
        category: "consumer",
        domain: "consumer",
    },
    {
        id: "cp-4",
        act: "Consumer Protection Act, 2019",
        section: "Section 39",
        title: "Defective Goods and Deficient Services",
        content:
            "A consumer can complain about defective goods, deficient services, unfair trade practices, or overcharging. The Commission may order replacement, refund, compensation, or discontinuation of unfair practices.",
        keywords: ["defective", "deficient", "refund", "replacement", "compensation", "overcharging", "product", "service", "faulty"],
        category: "consumer",
        domain: "consumer",
        caseLaw: "Nizam Institute of Medical Sciences v. Prasanth S. Dhananka (2009)",
    },
    {
        id: "cp-5",
        act: "Consumer Protection Act, 2019",
        section: "Section 83–87",
        title: "Product Liability",
        content:
            "Manufacturer, seller, or service provider can be held liable for harm caused by a defective product or deficiency in service. Liability is strict — no need to prove negligence.",
        keywords: ["product", "liability", "manufacturer", "seller", "harm", "defect", "negligence", "strict"],
        category: "consumer",
        domain: "consumer",
    },
    {
        id: "cp-6",
        act: "Consumer Protection Act, 2019",
        section: "Section 2(47)",
        title: "Unfair Trade Practices",
        content:
            "Includes false representation, misleading advertisements, hoarding, destruction of goods, not issuing bill/receipt, refusing to take back defective goods, and disclosing personal information without consent.",
        keywords: ["unfair", "trade", "false", "advertisement", "misleading", "fraud", "cheat", "scam"],
        category: "consumer",
        domain: "consumer",
    },
    {
        id: "cp-7",
        act: "Consumer Protection Act, 2019",
        section: "Section 2(6)",
        title: "Consumer Complaint Definition",
        content:
            "A consumer complaint can be filed for: unfair or restrictive trade practice, defective goods, deficient services, excess pricing, goods hazardous to life, or unfair contracts. The complaint must be filed within two years of the cause of action.",
        keywords: ["complaint", "definition", "restrictive", "unfair", "contract", "limitation", "two years", "time limit"],
        category: "consumer",
        domain: "consumer",
    },
    {
        id: "cp-8",
        act: "Consumer Protection Act, 2019",
        section: "Section 38",
        title: "E-commerce Consumer Rights",
        content:
            "E-commerce entities must display complete details of goods and services, return/refund/exchange policy, terms and conditions, customer care details, and grievance redressal mechanism. Consumers can cancel within time allowed.",
        keywords: ["ecommerce", "online", "shopping", "return", "refund", "exchange", "website", "app", "delivery"],
        category: "consumer",
        domain: "consumer",
    },
    {
        id: "cp-9",
        act: "Consumer Protection Act, 2019",
        section: "Section 94",
        title: "Mediation in Consumer Disputes",
        content:
            "Consumer commissions may refer disputes to mediation. Mediation must be completed within specified time. Settlement reached through mediation is binding. This provides a faster alternative to formal adjudication.",
        keywords: ["mediation", "settlement", "alternative", "dispute", "resolution", "adr", "negotiate"],
        category: "consumer",
        domain: "consumer",
    },

    // ══════════════════════════════════════════════════════════
    // ── RIGHT TO INFORMATION ─────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "rti-1",
        act: "Right to Information Act, 2005",
        section: "Section 6",
        title: "Filing an RTI Application",
        content:
            "Any citizen of India can file an RTI application to any public authority. The application must be in writing (English, Hindi, or official language) with ₹10 fee. No reason needs to be given for seeking information.",
        keywords: ["rti", "information", "application", "file", "government", "public", "authority", "transparency"],
        category: "general_civil",
        domain: "general_civil",
        caseLaw: "CBSE v. Aditya Bandopadhyay (2011)",
    },
    {
        id: "rti-2",
        act: "Right to Information Act, 2005",
        section: "Section 7",
        title: "Time Limit for RTI Response",
        content:
            "The Public Information Officer must respond within 30 days (48 hours if life/liberty is involved). If not satisfied, first appeal to senior officer within 30 days, then second appeal to Information Commission.",
        keywords: ["rti", "response", "time", "days", "appeal", "officer", "deadline"],
        category: "general_civil",
        domain: "general_civil",
    },
    {
        id: "rti-3",
        act: "Right to Information Act, 2005",
        section: "Section 8",
        title: "Exemptions from RTI Disclosure",
        content:
            "Information affecting sovereignty, security, scientific interest, or trade secrets may be exempt. Information related to cabinet papers is generally exempt for first 20 years. However, information about corruption and human rights violations cannot be denied.",
        keywords: ["rti", "exempt", "exception", "denied", "security", "secret", "classified", "corruption"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // ── CIVIL PROCEDURE ──────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "cpc-1",
        act: "Code of Civil Procedure, 1908",
        section: "Order VII Rule 1",
        title: "Filing a Civil Suit",
        content:
            "A plaint (civil suit) must contain: name of the court, particulars of plaintiff and defendant, facts of the case, cause of action, relief sought, and jurisdiction details. Court fees must be paid as per state rules.",
        keywords: ["civil", "suit", "plaint", "court", "file", "case", "procedure", "lawsuit"],
        category: "general_civil",
        domain: "general_civil",
        caseLaw: "ABC Laminart v. A.P. Agencies (1989)",
    },
    {
        id: "cpc-2",
        act: "Code of Civil Procedure, 1908",
        section: "Section 9",
        title: "Jurisdiction of Civil Courts",
        content:
            "Civil courts have jurisdiction to try all suits of a civil nature unless barred. The suit must be filed where the cause of action arises or where the defendant resides.",
        keywords: ["jurisdiction", "civil", "court", "where", "file", "area", "territorial"],
        category: "general_civil",
        domain: "general_civil",
    },
    {
        id: "cpc-3",
        act: "Code of Civil Procedure, 1908",
        section: "Order XXXIX Rules 1-2",
        title: "Temporary Injunction",
        content:
            "Courts may grant temporary injunctions to prevent irreparable injury, protecting property in dispute, or stopping a party from wasting assets. Balance of convenience and prima facie case must be established.",
        keywords: ["injunction", "temporary", "stay", "order", "urgent", "property", "restraining"],
        category: "general_civil",
        domain: "general_civil",
    },
    {
        id: "cpc-4",
        act: "Code of Civil Procedure, 1908",
        section: "Section 89",
        title: "Alternative Dispute Resolution",
        content:
            "Courts may refer civil disputes to arbitration, conciliation, Lok Adalat, or mediation if elements of settlement exist. Lok Adalat awards are final and binding. No court fee for Lok Adalat proceedings.",
        keywords: ["adr", "arbitration", "lok adalat", "mediation", "conciliation", "settlement", "alternative"],
        category: "general_civil",
        domain: "general_civil",
        caseLaw: "Afcons Infrastructure Ltd. v. Cherian Varkey Construction (2010)",
    },

    // ══════════════════════════════════════════════════════════
    // ── RENT / HOUSING ───────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "rent-1",
        act: "Model Tenancy Act, 2021",
        section: "Section 4–6",
        title: "Tenant and Landlord Rights",
        content:
            "Written agreement is mandatory. Rent Authority resolves disputes. Security deposit capped at 2 months rent. Landlord must give 3 months notice for eviction. Tenant has right to essential services.",
        keywords: ["rent", "tenant", "landlord", "lease", "agreement", "deposit", "eviction", "housing"],
        category: "general_civil",
        domain: "property",
        caseLaw: "Satyawati Sharma v. Union of India (2008)",
    },
    {
        id: "rent-2",
        act: "Model Tenancy Act, 2021",
        section: "Section 21-22",
        title: "Eviction Grounds and Process",
        content:
            "Landlord can seek eviction for non-payment of rent for 2 months, misuse of premises, subletting without permission, or structural damage. Must give written notice. Tenant can contest before Rent Authority.",
        keywords: ["eviction", "evict", "remove", "tenant", "notice", "non-payment", "vacate", "landlord"],
        category: "property",
        domain: "property",
    },
    {
        id: "rent-3",
        act: "Model Tenancy Act, 2021",
        section: "Section 14-15",
        title: "Rent Increase and Revision",
        content:
            "Rent can be revised as per tenancy agreement terms. In absence of agreement, revision not permitted more than once a year. Any dispute regarding rent revision can be taken to the Rent Authority.",
        keywords: ["rent", "increase", "revision", "hike", "raise", "amount", "monthly", "annual"],
        category: "property",
        domain: "property",
    },

    // ══════════════════════════════════════════════════════════
    // ── PROPERTY LAW ─────────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "prop-1",
        act: "Transfer of Property Act, 1882",
        section: "Section 54",
        title: "Sale of Immovable Property",
        content:
            "Transfer of ownership of immovable property exceeding ₹100 can only be made by a registered instrument (sale deed). The buyer acquires all rights, title, and interest. Registration is compulsory under the Registration Act.",
        keywords: ["property", "sale", "land", "house", "flat", "registration", "deed", "transfer", "buy"],
        category: "property",
        domain: "property",
    },
    {
        id: "prop-2",
        act: "Registration Act, 1908",
        section: "Section 17",
        title: "Documents Requiring Compulsory Registration",
        content:
            "All documents of sale, gift, mortgage, lease (over 1 year) of immovable property must be registered. Unregistered documents cannot be used as evidence in court. Registration must be done within 4 months of execution.",
        keywords: ["registration", "register", "document", "property", "stamp", "deed", "compulsory"],
        category: "property",
        domain: "property",
    },
    {
        id: "prop-3",
        act: "Indian Succession Act, 1925 / Hindu Succession Act, 1956",
        section: "Various",
        title: "Inheritance and Succession Rights",
        content:
            "Property devolves to legal heirs by will (testamentary succession) or by law (intestate succession). Under Hindu law, daughters have equal coparcenary rights. Muslim law follows personal law rules for inheritance shares.",
        keywords: ["inheritance", "succession", "heir", "will", "property", "daughter", "son", "ancestor", "death", "family"],
        category: "family",
        domain: "family",
        caseLaw: "Vineeta Sharma v. Rakesh Sharma (2020)",
    },
    {
        id: "prop-4",
        act: "Real Estate (Regulation and Development) Act, 2016 (RERA)",
        section: "Section 18",
        title: "Delayed Possession by Builder",
        content:
            "If a builder fails to give possession by the agreed date, the buyer can withdraw and get a full refund with interest, or continue and receive monthly interest compensation. Builder must register project with RERA before selling.",
        keywords: ["rera", "builder", "possession", "delay", "flat", "apartment", "real estate", "refund", "interest", "construction"],
        category: "consumer",
        domain: "property",
        caseLaw: "Pioneer Urban Land & Infrastructure v. Govindan Raghavan (2019)",
    },
    {
        id: "prop-5",
        act: "Real Estate (Regulation and Development) Act, 2016 (RERA)",
        section: "Section 14-15",
        title: "Structural Defects in Property",
        content:
            "Builder is responsible for structural defects and deficiencies for 5 years from possession date. Must rectify at own cost within 30 days of complaint. RERA Authority can order compensation. Buyer can file complaint on RERA website.",
        keywords: ["structural", "defect", "builder", "quality", "construction", "rera", "repair", "damage", "building"],
        category: "consumer",
        domain: "property",
    },

    // ══════════════════════════════════════════════════════════
    // ── LABOUR & EMPLOYMENT ──────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "lab-1",
        act: "Payment of Wages Act, 1936",
        section: "Section 5",
        title: "Timely Payment of Wages",
        content:
            "Wages must be paid before the 7th day (establishments < 1000 employees) or 10th day (> 1000) after the wage period. Unauthorized deductions are illegal.",
        keywords: ["wages", "salary", "payment", "delay", "employer", "deduction", "labour", "worker"],
        category: "labour",
        domain: "labour",
        caseLaw: "Unichoyi v. State of Kerala (1962)",
    },
    {
        id: "lab-2",
        act: "Industrial Disputes Act, 1947",
        section: "Section 25F",
        title: "Wrongful Termination and Retrenchment",
        content:
            "An employer must give one month notice (or pay in lieu) and 15 days average pay per year of service before retrenchment. Termination without following due process is illegal. Workers can raise an industrial dispute.",
        keywords: ["termination", "fired", "sacked", "retrenchment", "notice", "employer", "wrongful", "job", "employment"],
        category: "labour",
        domain: "labour",
        caseLaw: "Workmen of Firestone Tyre v. Firestone Tyre (1973)",
    },
    {
        id: "lab-3",
        act: "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013",
        section: "Section 4-9",
        title: "Sexual Harassment at Workplace",
        content:
            "Every employer must constitute an Internal Complaints Committee (ICC). Complaints must be filed within 3 months. Inquiry must be completed in 90 days. Complainant can request transfer or leave during inquiry. Employer can be penalized for non-compliance.",
        keywords: ["sexual", "harassment", "workplace", "posh", "complaint", "icc", "women", "employer"],
        category: "labour",
        domain: "labour",
        caseLaw: "Vishaka v. State of Rajasthan (1997)",
    },
    {
        id: "lab-4",
        act: "Employees' Provident Fund Act, 1952",
        section: "Section 6-7",
        title: "Provident Fund (PF) Rights",
        content:
            "Both employer and employee contribute 12% of basic salary to EPF. PF can be fully withdrawn after retirement (58 years), 2 months of unemployment, or for specific purposes (home loan, medical, education). Partial withdrawal allowed after 5 years of service.",
        keywords: ["pf", "provident", "fund", "epf", "retirement", "withdraw", "employer", "contribution", "pension"],
        category: "labour",
        domain: "labour",
    },
    {
        id: "lab-5",
        act: "Minimum Wages Act, 1948",
        section: "Section 12",
        title: "Minimum Wage Entitlement",
        content:
            "Every employer must pay at least the minimum wage fixed by the government for that class of work. Minimum wages vary by state and type of employment. Paying below minimum wage is a criminal offence punishable with fine and imprisonment.",
        keywords: ["minimum", "wage", "salary", "underpaid", "low", "pay", "worker", "labour"],
        category: "labour",
        domain: "labour",
    },
    {
        id: "lab-6",
        act: "Payment of Gratuity Act, 1972",
        section: "Section 4",
        title: "Gratuity Entitlement",
        content:
            "An employee who has completed 5 years of continuous service is entitled to gratuity on resignation, retirement, or death. Gratuity = 15 days wages × years of service. Maximum gratuity is ₹20 lakh. Forfeiture allowed only for misconduct causing damage.",
        keywords: ["gratuity", "retirement", "resign", "service", "years", "entitlement", "employer"],
        category: "labour",
        domain: "labour",
    },

    // ══════════════════════════════════════════════════════════
    // ── FAMILY LAW ───────────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "fam-1",
        act: "Protection of Women from Domestic Violence Act, 2005",
        section: "Section 12",
        title: "Filing a Domestic Violence Complaint",
        content:
            "An aggrieved woman can file an application before the Magistrate seeking protection, residence, monetary relief, custody, and compensation orders. Protection Officers and Service Providers can assist.",
        keywords: ["domestic", "violence", "woman", "protection", "abuse", "husband", "family"],
        category: "family",
        domain: "family",
        caseLaw: "Hiral P. Harsora v. Kusum Narottamdas Harsora (2016)",
    },
    {
        id: "fam-2",
        act: "Hindu Marriage Act, 1955",
        section: "Section 13",
        title: "Grounds for Divorce",
        content:
            "Divorce may be sought on grounds of: adultery, cruelty, desertion for 2+ years, conversion to another religion, unsound mind, leprosy, venereal disease, renunciation, or presumption of death (7 years). Mutual consent divorce under Section 13B requires 1 year of separation.",
        keywords: ["divorce", "separation", "marriage", "husband", "wife", "mutual consent", "grounds", "adultery", "cruelty"],
        category: "family",
        domain: "family",
        caseLaw: "Shilpa Sailesh v. Varun Sreenivasan (2023)",
    },
    {
        id: "fam-3",
        act: "Hindu Marriage Act, 1955 / CrPC Section 125",
        section: "Section 24 / Section 125",
        title: "Maintenance and Alimony",
        content:
            "A wife (or husband unable to maintain self) can claim maintenance during and after divorce proceedings. Under Section 125 CrPC, maintenance can be claimed by wife, children, and parents. Court considers income, property, and lifestyle.",
        keywords: ["maintenance", "alimony", "support", "wife", "husband", "child", "financial", "monthly", "divorce"],
        category: "family",
        domain: "family",
        caseLaw: "Rajnesh v. Neha (2020)",
    },
    {
        id: "fam-4",
        act: "Guardians and Wards Act, 1890 / Hindu Minority and Guardianship Act, 1956",
        section: "Section 6-7",
        title: "Child Custody Rights",
        content:
            "In custody disputes, welfare of the child is the paramount consideration. Mother typically gets custody of children under 5. Father is natural guardian but mother has equal rights. Court considers child's preference if old enough.",
        keywords: ["custody", "child", "children", "guardian", "mother", "father", "welfare", "minor", "parenting"],
        category: "family",
        domain: "family",
        caseLaw: "Gaurav Nagpal v. Sumedha Nagpal (2009)",
    },
    {
        id: "fam-5",
        act: "Dowry Prohibition Act, 1961",
        section: "Section 3-4",
        title: "Dowry Prohibition",
        content:
            "Giving or taking dowry is punishable with minimum 5 years imprisonment and ₹15,000 fine (or value of dowry). Demanding dowry is also an offence. Dowry includes any property or valuable security given in connection with marriage.",
        keywords: ["dowry", "marriage", "demand", "gift", "bride", "groom", "prohibition", "harassment"],
        category: "family",
        domain: "family",
        caseLaw: "Pratibha Rani v. Suraj Kumar (1985)",
    },

    // ══════════════════════════════════════════════════════════
    // ── CONTRACT LAW ─────────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "con-1",
        act: "Indian Contract Act, 1872",
        section: "Section 73",
        title: "Breach of Contract and Damages",
        content:
            "When a contract is broken, the injured party is entitled to compensation for loss or damage naturally arising from the breach. Compensation for remote or indirect loss is not available. Anticipatory breach allows cancellation before performance date.",
        keywords: ["contract", "breach", "damages", "compensation", "agreement", "broken", "promise", "obligation"],
        category: "contract",
        domain: "contract",
        caseLaw: "Hadley v. Baxendale (1854)",
    },
    {
        id: "con-2",
        act: "Indian Contract Act, 1872",
        section: "Section 10-11",
        title: "Valid Contract Essentials",
        content:
            "A valid contract requires: free consent, competent parties (age 18+, sound mind), lawful consideration, lawful object, and not expressly void. Contracts by minors are void ab initio. Consent obtained by coercion, fraud, or misrepresentation is voidable.",
        keywords: ["contract", "valid", "agreement", "consent", "minor", "void", "fraud", "coercion", "essentials"],
        category: "contract",
        domain: "contract",
    },
    {
        id: "con-3",
        act: "Specific Relief Act, 1963",
        section: "Section 14-16",
        title: "Specific Performance of Contract",
        content:
            "Court may order specific performance when monetary damages are inadequate, particularly for contracts involving immovable property. Not available for personal service contracts. The party seeking relief must have performed or been ready to perform their part.",
        keywords: ["specific", "performance", "enforcement", "court", "order", "property", "contract", "execute"],
        category: "contract",
        domain: "contract",
    },

    // ══════════════════════════════════════════════════════════
    // ── CYBER LAW ────────────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "cyber-1",
        act: "Information Technology Act, 2000",
        section: "Section 66C-66D",
        title: "Online Fraud and Identity Theft",
        content:
            "Using someone's electronic signature, password, or unique identification feature fraudulently is punishable with up to 3 years imprisonment and ₹1 lakh fine. Cheating by personation using computer resources is punishable with up to 3 years imprisonment.",
        keywords: ["online", "fraud", "identity", "theft", "phishing", "password", "hacking", "cyber", "scam", "internet"],
        category: "general_civil",
        domain: "general_civil",
    },
    {
        id: "cyber-2",
        act: "Information Technology Act, 2000",
        section: "Section 43A",
        title: "Data Protection and Privacy Breach",
        content:
            "Any body corporate handling sensitive personal data must implement reasonable security practices. Failure to protect data resulting in wrongful loss entitles the affected person to compensation. No cap on compensation amount.",
        keywords: ["data", "privacy", "breach", "personal", "information", "leak", "security", "compensation", "protection"],
        category: "general_civil",
        domain: "general_civil",
    },
    {
        id: "cyber-3",
        act: "Information Technology Act, 2000",
        section: "Section 67",
        title: "Publishing Obscene Content Online",
        content:
            "Publishing or transmitting obscene material electronically is punishable with imprisonment up to 5 years and ₹10 lakh fine on second conviction. Includes sexually explicit content involving minors (Section 67B — up to 7 years).",
        keywords: ["obscene", "pornography", "online", "content", "publish", "image", "video", "social media"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // ── MOTOR VEHICLE ────────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "mv-1",
        act: "Motor Vehicles Act, 1988",
        section: "Section 166",
        title: "Motor Accident Compensation Claim",
        content:
            "Victims of motor vehicle accidents (or their dependents) can claim compensation from the Motor Accidents Claims Tribunal. No-fault liability up to ₹50,000 for death, ₹25,000 for injury.",
        keywords: ["accident", "vehicle", "car", "compensation", "motor", "injury", "insurance", "claim"],
        category: "general_civil",
        domain: "general_civil",
        caseLaw: "Sarla Verma v. Delhi Transport Corporation (2009)",
    },
    {
        id: "mv-2",
        act: "Motor Vehicles Act, 1988",
        section: "Section 163A",
        title: "No-Fault Accident Compensation",
        content:
            "Compensation available without proving fault of the vehicle owner/driver. Based on a structured formula considering age and income of victim. Available for both death and permanent disability cases. Claim must be filed within 6 months.",
        keywords: ["accident", "no fault", "compensation", "hit and run", "death", "disability", "claim", "victim"],
        category: "general_civil",
        domain: "general_civil",
    },
    {
        id: "mv-3",
        act: "Motor Vehicles Act, 1988",
        section: "Section 146",
        title: "Compulsory Vehicle Insurance",
        content:
            "No motor vehicle can be used in a public place without a valid third-party insurance policy. Driving without insurance is punishable with ₹2,000 fine and/or imprisonment up to 3 months. Insurance company must settle third-party claims.",
        keywords: ["insurance", "vehicle", "third party", "policy", "driving", "without", "mandatory", "premium"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // ── CONSTITUTIONAL REMEDIES ──────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "const-1",
        act: "Constitution of India",
        section: "Article 226 / Article 32",
        title: "Writ Petition for Fundamental Rights",
        content:
            "Any person whose fundamental rights are violated can file a writ petition in the High Court (Article 226) or Supreme Court (Article 32). Types of writs: Habeas Corpus, Mandamus, Certiorari, Prohibition, Quo Warranto. PIL can be filed by any public-spirited person.",
        keywords: ["writ", "fundamental", "rights", "high court", "supreme court", "pil", "petition", "constitution"],
        category: "general_civil",
        domain: "general_civil",
        caseLaw: "Romesh Thappar v. State of Madras (1950)",
    },
    {
        id: "const-2",
        act: "Legal Services Authorities Act, 1987",
        section: "Section 12",
        title: "Free Legal Aid Eligibility",
        content:
            "Free legal aid is available to: SC/ST members, women, children, persons with disabilities, victims of mass disaster, industrial workers, persons in custody, and anyone with annual income below ₹3 lakh (₹5 lakh in some states).",
        keywords: ["free", "legal", "aid", "lawyer", "poor", "income", "nalsa", "eligible", "representation"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // ── INSURANCE ────────────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "ins-1",
        act: "Insurance Act, 1938 / IRDAI Regulations",
        section: "Section 45",
        title: "Insurance Claim Denial and Dispute",
        content:
            "Insurer cannot deny a claim after 3 years from policy commencement on grounds of misrepresentation. Disputes can be taken to Insurance Ombudsman (claims up to ₹30 lakh) or Consumer Commission. Ombudsman decision is binding on the insurer.",
        keywords: ["insurance", "claim", "denied", "rejected", "policy", "health", "life", "ombudsman", "irdai"],
        category: "consumer",
        domain: "consumer",
    },
    {
        id: "ins-2",
        act: "IRDAI Regulations on Health Insurance",
        section: "Various",
        title: "Health Insurance Claim Process",
        content:
            "Insurer must settle cashless claims within specified time. Pre-existing disease waiting period maximum 48 months. Cannot reject claim for procedural delay. Grievance to be addressed within 15 days. IRDAI toll-free helpline: 155255.",
        keywords: ["health", "insurance", "hospital", "claim", "medical", "cashless", "treatment", "pre-existing"],
        category: "consumer",
        domain: "consumer",
    },

    // ══════════════════════════════════════════════════════════
    // ── BANKING & FINANCE ────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "bank-1",
        act: "Negotiable Instruments Act, 1881",
        section: "Section 138",
        title: "Cheque Bounce / Dishonour",
        content:
            "Dishonour of cheque for insufficient funds is a criminal offence punishable with imprisonment up to 2 years or fine up to twice the cheque amount. Payee must send demand notice within 30 days. Complaint must be filed within 30 days of non-payment after notice.",
        keywords: ["cheque", "bounce", "dishonour", "payment", "bank", "insufficient", "funds", "notice"],
        category: "contract",
        domain: "contract",
        caseLaw: "Dashrath Rupsingh Rathod v. State of Maharashtra (2014)",
    },
    {
        id: "bank-2",
        act: "RBI Banking Ombudsman Scheme",
        section: "Various",
        title: "Banking Complaint and RBI Ombudsman",
        content:
            "Complaints against banks for deficiency in service can be filed with the RBI Banking Ombudsman. Covers ATM issues, online banking fraud, loan processing delays, and excessive charges. File complaint on cms.rbi.org.in. No fee required.",
        keywords: ["bank", "complaint", "rbi", "ombudsman", "atm", "loan", "charge", "service", "account"],
        category: "consumer",
        domain: "consumer",
    },

    // ══════════════════════════════════════════════════════════
    // ── CRIMINAL (detection only — NOT for giving advice) ────
    // ══════════════════════════════════════════════════════════
    {
        id: "cr-1",
        act: "Indian Penal Code, 1860",
        section: "Various",
        title: "Criminal Matters",
        content:
            "Matters involving murder, assault, robbery, theft, kidnapping, sexual offences, fraud, and other criminal acts fall under the Indian Penal Code and Criminal Procedure Code. These require professional legal representation.",
        keywords: ["murder", "assault", "robbery", "theft", "kidnapping", "rape", "criminal", "ipc", "fir", "police", "arrest", "bail"],
        category: "criminal",
        domain: "criminal",
    },
    {
        id: "cr-2",
        act: "Bharatiya Nyaya Sanhita, 2023",
        section: "Various",
        title: "New Criminal Code Matters",
        content:
            "The BNS replaces the IPC. Matters involving serious criminal offences, cyber crimes, organized crime, and terrorism require specialized legal counsel and police involvement.",
        keywords: ["bns", "cyber", "crime", "terrorism", "organized", "offence", "criminal", "cheating", "forgery"],
        category: "criminal",
        domain: "criminal",
    },

    // ══════════════════════════════════════════════════════════
    // ── NUISANCE LAW ─────────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "nuis-1",
        act: "Indian Penal Code, 1860",
        section: "Section 268",
        title: "Public Nuisance",
        content:
            "A person is guilty of public nuisance who does any act or is guilty of illegal omission which causes common injury, danger, or annoyance to the public. This includes loud noise, foul smells, obstruction of public ways, and disturbances affecting the neighbourhood.",
        keywords: ["nuisance", "public", "noise", "disturbance", "annoyance", "neighbourhood", "neighbour", "community", "obstruction"],
        category: "criminal",
        domain: "criminal",
        caseLaw: "Ratlam Municipal Corporation v. Shri Vardhichand (1980)",
    },
    {
        id: "nuis-2",
        act: "Indian Penal Code, 1860",
        section: "Section 290",
        title: "Punishment for Public Nuisance",
        content:
            "Whoever commits a public nuisance in any case not otherwise punishable shall be punished with fine up to ₹200. Continuing nuisance can be addressed by a Magistrate under Section 133 CrPC who may issue conditional orders for removal.",
        keywords: ["nuisance", "punishment", "fine", "magistrate", "public", "continuing", "removal"],
        category: "criminal",
        domain: "criminal",
    },
    {
        id: "nuis-3",
        act: "Law of Torts (Common Law)",
        section: "Tort of Private Nuisance",
        title: "Private Nuisance — Neighbour Disputes",
        content:
            "Private nuisance is unreasonable interference with a person's use and enjoyment of their property. Includes excessive noise, vibration, smoke, smells, water leakage from neighbouring property, overhanging branches, and pet/animal disturbances. The affected party can seek injunction and damages through civil suit.",
        keywords: ["nuisance", "private", "neighbour", "neighbor", "noise", "smell", "smoke", "property", "interference", "enjoyment", "disturbance", "dog", "pet", "animal", "barking"],
        category: "general_civil",
        domain: "general_civil",
        caseLaw: "Radhey Shyam v. Gur Prasad (1978)",
    },
    {
        id: "nuis-4",
        act: "Code of Criminal Procedure, 1973",
        section: "Section 133",
        title: "Magistrate's Power to Remove Nuisance",
        content:
            "A District Magistrate or Sub-divisional Magistrate can issue a conditional order for removal of nuisance. Applies to obstruction, nuisance, danger to public health, construction causing danger, and disposal of substances. The person can appear and contest the order.",
        keywords: ["magistrate", "nuisance", "order", "removal", "public", "health", "danger", "conditional"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // ── ANIMAL LAW ───────────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "anim-1",
        act: "Prevention of Cruelty to Animals Act, 1960",
        section: "Section 11",
        title: "Animal Cruelty and Protection",
        content:
            "It is illegal to beat, kick, torture, overload, or cause unnecessary suffering to any animal. Punishment includes fine up to ₹100 (first offence) or ₹500 and/or up to 3 months imprisonment (subsequent offence). Stray animal feeding is legal — no law prohibits it.",
        keywords: ["animal", "cruelty", "dog", "cat", "pet", "stray", "abuse", "torture", "feeding", "protection"],
        category: "general_civil",
        domain: "general_civil",
        caseLaw: "Animal Welfare Board of India v. A. Nagaraja (2014)",
    },
    {
        id: "anim-2",
        act: "Indian Penal Code, 1860 / Municipal Laws",
        section: "Section 289 IPC / Municipal Bylaws",
        title: "Dog Bite and Animal Attack Liability",
        content:
            "Under Section 289 IPC, keeping a dangerous animal negligently is punishable with up to 6 months imprisonment or fine up to ₹1,000. Owner is liable for dog bite injuries under tort law (strict liability for dangerous breeds, negligence for others). Municipal corporations have dog registration and leash requirements.",
        keywords: ["dog", "bite", "attack", "animal", "owner", "liability", "negligence", "dangerous", "leash", "registration", "stray", "pet"],
        category: "criminal",
        domain: "criminal",
    },
    {
        id: "anim-3",
        act: "Animal Birth Control Rules, 2023 / Municipal Laws",
        section: "Various",
        title: "Stray Dog and Animal Conflict Resolution",
        content:
            "Stray dogs cannot be killed or relocated — they must be sterilised (ABC programme) and vaccinated. Citizens can complain to municipal authorities about aggressive strays. Feeding stray animals is a protected activity but feeders must maintain cleanliness. Dog-related neighbour disputes should be resolved through local municipal authorities or civil courts.",
        keywords: ["stray", "dog", "barking", "neighbour", "complaint", "municipal", "corporation", "feeding", "aggressive", "abc", "sterilisation"],
        category: "general_civil",
        domain: "general_civil",
    },
    {
        id: "anim-4",
        act: "Law of Torts / IPC Section 268",
        section: "Tort & IPC",
        title: "Pet Noise and Barking Complaints",
        content:
            "Excessive barking from a pet dog can constitute both private nuisance (tort — civil suit for injunction and damages) and public nuisance (IPC 268 — criminal complaint to Magistrate). The owner has a duty to control their pet. Municipal bylaws may set specific noise and pet-keeping rules. Affected neighbours can file complaint with local police, municipal authority, or civil court.",
        keywords: ["barking", "dog", "noise", "pet", "complaint", "neighbour", "neighbor", "nuisance", "loud", "disturbance", "animal", "night"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // ── NOISE / POLLUTION ────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "noise-1",
        act: "Noise Pollution (Regulation and Control) Rules, 2000",
        section: "Rule 3-5",
        title: "Noise Pollution Limits and Complaints",
        content:
            "Residential zones: 55 dB daytime, 45 dB nighttime (10 PM – 6 AM). Industrial zones: 75/70 dB. Commercial: 65/55 dB. Loudspeakers cannot be used at night (10 PM – midnight – 6 AM). Violation is punishable under Environment Protection Act. Complaint to police or Pollution Control Board.",
        keywords: ["noise", "pollution", "loud", "speaker", "music", "decibel", "night", "residential", "complaint", "disturbance", "sound", "dj"],
        category: "nuisance",
        domain: "nuisance",
        caseLaw: "Re: Noise Pollution — In re (2005) SC",
    },
    {
        id: "noise-2",
        act: "Environment Protection Act, 1986",
        section: "Section 15",
        title: "Environmental Pollution Penalty",
        content:
            "Violation of environmental rules (including noise pollution) is punishable with imprisonment up to 5 years and/or fine up to ₹1 lakh. Continuing violation attracts additional fine of ₹5,000 per day. Complaints can be filed with State Pollution Control Board or National Green Tribunal.",
        keywords: ["environment", "pollution", "penalty", "fine", "noise", "air", "water", "ngt", "green", "tribunal"],
        category: "nuisance",
        domain: "nuisance",
    },

    // ══════════════════════════════════════════════════════════
    // ── NEIGHBOUR DISPUTES ───────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "neigh-1",
        act: "Indian Easements Act, 1882",
        section: "Section 4, 7, 15",
        title: "Easement Rights and Neighbour Boundaries",
        content:
            "An easement is a right to use another's property (right of way, light, air, water). Easement by prescription is acquired by continuous use for 20 years. A neighbour cannot block natural light/air you've enjoyed for 20+ years. Boundary wall disputes can be resolved through civil suit.",
        keywords: ["easement", "boundary", "wall", "neighbour", "neighbor", "property", "right of way", "light", "air", "water", "fence", "tree", "branch"],
        category: "general_civil",
        domain: "general_civil",
    },
    {
        id: "neigh-2",
        act: "Various / Civil Law",
        section: "General Provisions",
        title: "Common Neighbour Disputes and Remedies",
        content:
            "Common neighbour disputes include: noise complaints, water leakage/seepage, boundary encroachment, parking disputes, pet nuisance, construction blocking light/air, tree branches/roots causing damage, and waste disposal. Remedies include police complaint (nuisance), civil suit (damages/injunction), municipal complaint, and mediation through Lok Adalat.",
        keywords: ["neighbour", "neighbor", "dispute", "parking", "water", "leakage", "encroachment", "tree", "construction", "boundary", "complaint", "wall", "seepage"],
        category: "general_civil",
        domain: "general_civil",
    },
    {
        id: "neigh-3",
        act: "Specific Relief Act, 1963 / CPC",
        section: "Section 38-39",
        title: "Injunction Against Neighbour Nuisance",
        content:
            "A perpetual injunction can be granted to prevent continuation of nuisance by neighbour — excessive noise, pollution, encroachment, blocking access. Temporary injunction available for urgent cases. Court considers: severity of interference, locality character, duration, and claimant's sensitivity.",
        keywords: ["injunction", "neighbour", "neighbor", "nuisance", "stop", "prevent", "court", "order", "noise", "encroach"],
        category: "contract",
        domain: "contract",
    },

    // ══════════════════════════════════════════════════════════
    // ── MEDICAL / HEALTHCARE ─────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "med-1",
        act: "Consumer Protection Act, 2019 / Indian Medical Council Regulations",
        section: "Various",
        title: "Medical Negligence Complaint",
        content:
            "Medical negligence involves failure to exercise reasonable care by a medical professional causing injury or death. Compensation can be sought through Consumer Commission (as it's a deficiency in service), civil court, or criminal complaint. Written consent is mandatory before surgery. Patient has right to access medical records.",
        keywords: ["medical", "negligence", "doctor", "hospital", "surgery", "death", "injury", "malpractice", "treatment", "patient", "consent"],
        category: "consumer",
        domain: "consumer",
        caseLaw: "Jacob Mathew v. State of Punjab (2005)",
    },
    {
        id: "med-2",
        act: "Clinical Establishments Act, 2010 / Consumer Protection Act",
        section: "Various",
        title: "Hospital Billing and Overcharging",
        content:
            "Hospitals must display rates for procedures and services. Overcharging is an unfair trade practice. Holding dead body for non-payment of bills is illegal. Emergency treatment cannot be denied due to non-payment. Complaints can be filed with Consumer Commission or Health Department.",
        keywords: ["hospital", "bill", "overcharging", "treatment", "emergency", "body", "payment", "medical", "charges", "expensive"],
        category: "consumer",
        domain: "consumer",
    },

    // ══════════════════════════════════════════════════════════
    // ── EDUCATION ────────────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "edu-1",
        act: "Right of Children to Free and Compulsory Education Act, 2009",
        section: "Section 3-4",
        title: "Right to Education (RTE)",
        content:
            "Every child aged 6–14 has the right to free and compulsory education in a neighbourhood school. Private schools must reserve 25% seats for economically weaker sections. No child can be denied admission, held back, or expelled till completion of elementary education. No capitation fee or screening for admission.",
        keywords: ["education", "school", "child", "admission", "rte", "free", "capitation", "fee", "reservation", "ews"],
        category: "education",
        domain: "education",
        caseLaw: "Society for Unaided Private Schools v. Union of India (2012)",
    },
    {
        id: "edu-2",
        act: "UGC Regulations / Consumer Protection Act",
        section: "Various",
        title: "College and University Fee Disputes",
        content:
            "Educational institutions must follow fee structure approved by Fee Regulatory Authority. Excess fees, non-refund of fees on withdrawal before cut-off date, and capitation fees are actionable. Students can approach Fee Regulatory Committee, Consumer Commission, or file court case. UGC mandates refund policy for withdrawals.",
        keywords: ["college", "university", "fee", "refund", "admission", "capitation", "student", "education", "withdrawal"],
        category: "consumer",
        domain: "consumer",
    },

    // ══════════════════════════════════════════════════════════
    // ── SENIOR CITIZENS ──────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "senior-1",
        act: "Maintenance and Welfare of Parents and Senior Citizens Act, 2007",
        section: "Section 4-5",
        title: "Senior Citizen Maintenance Rights",
        content:
            "Children and legal heirs are obliged to maintain parents and senior citizens. If unable to maintain themselves, senior citizens can apply to the Maintenance Tribunal. Tribunal can order monthly maintenance up to ₹10,000 per month per parent. Abandonment of senior citizens is punishable with imprisonment up to 3 months.",
        keywords: ["senior", "citizen", "parent", "old", "age", "maintenance", "children", "abandon", "care", "elderly", "pension"],
        category: "family",
        domain: "family",
        caseLaw: "S. Vanitha v. Deputy Commissioner (2020)",
    },
    {
        id: "senior-2",
        act: "Maintenance and Welfare of Parents and Senior Citizens Act, 2007",
        section: "Section 23",
        title: "Transfer of Property by Senior Citizens",
        content:
            "If a senior citizen has transferred property to someone on condition of being cared for, and the transferee neglects or refuses to provide care, the transfer can be declared void by the Tribunal. This protects senior citizens who give away property and are then abandoned.",
        keywords: ["senior", "property", "transfer", "void", "care", "neglect", "will", "gift", "abandoned", "son", "daughter"],
        category: "family",
        domain: "family",
    },

    // ══════════════════════════════════════════════════════════
    // ── DEFAMATION ───────────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "defam-1",
        act: "Indian Penal Code, 1860",
        section: "Section 499-500",
        title: "Defamation — Criminal and Civil",
        content:
            "Making or publishing an imputation concerning any person intending to harm their reputation is defamation. Criminal defamation under IPC 499 is punishable with imprisonment up to 2 years. Civil defamation allows suit for damages. Truth is a defence if published for public good. Social media posts can constitute defamation.",
        keywords: ["defamation", "reputation", "slander", "libel", "false", "statement", "social media", "character", "honour", "name"],
        category: "criminal",
        domain: "criminal",
        caseLaw: "Subramanian Swamy v. Union of India (2016)",
    },

    // ══════════════════════════════════════════════════════════
    // ── HOUSING SOCIETY ──────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "soc-1",
        act: "State Cooperative Societies Act / RERA",
        section: "Various",
        title: "Housing Society Disputes",
        content:
            "Housing society disputes include: maintenance charges, parking allocation, pet-keeping rules, unauthorized construction, misuse of common areas. Society cannot ban pet-keeping (it's a legal right). Disputes can be taken to Cooperative Court/Registrar, Consumer Commission, or civil court. Society must hold AGM and maintain transparent accounts.",
        keywords: ["society", "housing", "flat", "apartment", "maintenance", "parking", "pet", "common", "area", "committee", "meeting", "agm"],
        category: "property",
        domain: "property",
    },

    // ══════════════════════════════════════════════════════════
    // ── TRESPASS ─────────────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "tres-1",
        act: "Indian Penal Code, 1860",
        section: "Section 441-447",
        title: "Criminal Trespass",
        content:
            "Entering or remaining in someone's property without permission to commit an offence, intimidate, insult, or annoy is criminal trespass (punishable with up to 3 months imprisonment). House-trespass (entering a building) is punishable with up to 1 year imprisonment. Lurking house-trespass at night — up to 3 years.",
        keywords: ["trespass", "enter", "property", "without", "permission", "break", "enter", "intrude", "house", "land", "boundary"],
        category: "criminal",
        domain: "criminal",
    },

    // ══════════════════════════════════════════════════════════
    // ── FOOD SAFETY ──────────────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "food-1",
        act: "Food Safety and Standards Act, 2006",
        section: "Section 26-30",
        title: "Food Adulteration and Safety Complaint",
        content:
            "Manufacturing, selling, or storing adulterated or misbranded food is punishable with imprisonment up to life (if causing death) and fine up to ₹10 lakh. Consumers can complain to the Food Safety Officer or FSSAI. Every food business must have FSSAI licence. Restaurant hygiene complaints can be filed with local Food Safety Department.",
        keywords: ["food", "adulteration", "safety", "restaurant", "hygiene", "fssai", "contamination", "poisoning", "quality", "licence"],
        category: "consumer",
        domain: "consumer",
    },

    // ══════════════════════════════════════════════════════════
    // ── ANTI-DISCRIMINATION ──────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "disc-1",
        act: "Constitution of India / SC/ST (Prevention of Atrocities) Act, 1989",
        section: "Article 15, 17 / Various",
        title: "Caste Discrimination and Untouchability",
        content:
            "Discrimination on grounds of religion, race, caste, sex, or place of birth is prohibited under Article 15. Untouchability is abolished (Article 17). SC/ST Atrocities Act provides stringent punishment for caste-based offences. Complaints can be filed with police (FIR mandatory), National Commission for SC/ST, or Human Rights Commission.",
        keywords: ["caste", "discrimination", "sc", "st", "obc", "untouchability", "atrocity", "reservation", "dalit", "bias"],
        category: "general_civil",
        domain: "general_civil",
        caseLaw: "Indian Medical Association v. Union of India (2011)",
    },
    {
        id: "disc-2",
        act: "Rights of Persons with Disabilities Act, 2016",
        section: "Section 3-5",
        title: "Disability Rights and Discrimination",
        content:
            "Persons with disabilities have equal rights. Discrimination in employment, education, or access to public facilities is prohibited. Government jobs must reserve 4% for disabled persons. Building accessibility is mandatory. Complaints to Chief Commissioner for Persons with Disabilities. Disability certificate provides benefits in education, travel, and taxation.",
        keywords: ["disability", "disabled", "handicap", "accessibility", "rights", "reservation", "discrimination", "employment", "certificate"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // ── ELECTRICITY / UTILITY ────────────────────────────────
    // ══════════════════════════════════════════════════════════
    {
        id: "elec-1",
        act: "Electricity Act, 2003",
        section: "Section 43-56",
        title: "Electricity Disputes and Disconnection",
        content:
            "Electricity cannot be disconnected without prior notice. Excessive billing can be disputed with the Electricity Ombudsman (after complaint to DISCOM). Prepaid meters can be contested. Theft of electricity is punishable with imprisonment. New connection must be provided within specified time. Complaint to Consumer Grievance Redressal Forum of DISCOM.",
        keywords: ["electricity", "bill", "disconnection", "power", "meter", "connection", "overcharging", "dispute", "discom", "supply"],
        category: "consumer",
        domain: "consumer",
    },


    // ══════════════════════════════════════════════════════════
    // CRIMINAL PROCEDURE — FIR, Arrest, Bail
    // ══════════════════════════════════════════════════════════
    {
        id: "crpc-1",
        act: "Code of Criminal Procedure, 1973 / BNSS 2023",
        section: "Section 154 CrPC / Section 173 BNSS",
        title: "FIR Registration Rights",
        content: "Any person can file an FIR for a cognizable offence. Police MUST register the FIR — refusal is punishable. FIR can be filed at any police station (Zero FIR) regardless of jurisdiction. Written complaint can also be sent to the Superintendent of Police. If police refuse, complaint to Judicial Magistrate under Section 156(3).",
        keywords: ["fir", "police", "complaint", "register", "report", "crime", "offence", "station", "zero fir", "refuse"],
        category: "criminal",
        domain: "criminal",
        caseLaw: "Lalita Kumari v. Govt. of U.P. (2014)",
    },
    {
        id: "crpc-2",
        act: "Code of Criminal Procedure, 1973",
        section: "Section 41, 41A, 50",
        title: "Rights During Arrest",
        content: "Arrested person must be informed of grounds of arrest immediately. Has right to inform a relative or friend. Must be produced before Magistrate within 24 hours. Cannot be detained beyond 24 hours without Magistrate's order. Women cannot be arrested after sunset and before sunrise except by a female officer with prior Magistrate permission.",
        keywords: ["arrest", "rights", "detained", "custody", "police", "24 hours", "magistrate", "woman", "inform"],
        category: "criminal",
        domain: "criminal",
        caseLaw: "D.K. Basu v. State of West Bengal (1997)",
    },
    {
        id: "crpc-3",
        act: "Code of Criminal Procedure, 1973",
        section: "Section 436, 437, 439",
        title: "Bail — Regular and Default",
        content: "Bail is a right in bailable offences — police station must grant it. For non-bailable offences, bail is at the court's discretion. Factors: nature of offence, evidence, flight risk, and criminal history. Default bail (Section 167(2)) if chargesheet not filed within 60/90 days. Bail cannot be denied as punishment.",
        keywords: ["bail", "bailable", "non-bailable", "court", "release", "jail", "custody", "default bail", "chargesheet"],
        category: "criminal",
        domain: "criminal",
        caseLaw: "Sanjay Chandra v. CBI (2012)",
    },
    {
        id: "crpc-4",
        act: "Code of Criminal Procedure, 1973",
        section: "Section 438",
        title: "Anticipatory Bail",
        content: "A person apprehending arrest in a non-bailable offence can apply for anticipatory bail to the High Court or Sessions Court. Court considers: nature of accusation, antecedents, possibility of fleeing, and whether accusation is made to injure/humiliate. Can impose conditions like surrendering passport or joining investigation.",
        keywords: ["anticipatory", "bail", "pre-arrest", "apprehension", "high court", "sessions", "protection", "arrest"],
        category: "criminal",
        domain: "criminal",
        caseLaw: "Sushila Aggarwal v. State (NCT of Delhi) (2020)",
    },
    {
        id: "crpc-5",
        act: "Code of Criminal Procedure, 1973",
        section: "Section 482 / Article 226, 227",
        title: "Quashing of FIR",
        content: "High Court can quash FIR or criminal proceedings if: no prima facie case exists, complaint is frivolous, or continuation would be abuse of process. Application under Section 482 CrPC or Article 226 of Constitution. Settlement between parties in compoundable offences can lead to quashing.",
        keywords: ["quash", "fir", "high court", "false", "case", "frivolous", "482", "criminal", "proceedings", "dismiss"],
        category: "criminal",
        domain: "criminal",
    },
    {
        id: "crpc-6",
        act: "Indian Penal Code / BNS 2023",
        section: "Section 498A IPC / Section 85 BNS",
        title: "Cruelty by Husband or Relatives",
        content: "Husband or his relatives subjecting a woman to cruelty is punishable with imprisonment up to 3 years and fine. Cruelty includes physical and mental torture, harassment for dowry, or conduct driving the woman to suicide. Cognizable, non-bailable, and non-compoundable offence. FIR can be filed at woman's current residence.",
        keywords: ["498a", "cruelty", "husband", "wife", "dowry", "harassment", "marriage", "torture", "in-laws"],
        category: "criminal",
        domain: "criminal",
        caseLaw: "Arnesh Kumar v. State of Bihar (2014)",
    },

    // ══════════════════════════════════════════════════════════
    // TAX LAW — Income Tax, GST
    // ══════════════════════════════════════════════════════════
    {
        id: "tax-1",
        act: "Income Tax Act, 1961",
        section: "Section 139, 234A-F",
        title: "Income Tax Filing and Penalties",
        content: "Every individual with income above ₹2.5 lakh (₹3 lakh for senior citizens, ₹5 lakh for super seniors) must file ITR. Due date: July 31 for individuals. Late filing penalty: ₹5,000 (₹1,000 if income below ₹5 lakh). Non-filing can attract prosecution for tax evasion. Revised return can be filed before December 31.",
        keywords: ["income", "tax", "itr", "filing", "return", "penalty", "deadline", "late", "exemption"],
        category: "general_civil",
        domain: "general_civil",
    },
    {
        id: "tax-2",
        act: "Income Tax Act, 1961",
        section: "Section 143, 144, 147",
        title: "Income Tax Assessment and Disputes",
        content: "If taxpayer disagrees with assessment order, appeal to Commissioner of Income Tax (Appeals) within 30 days. Further appeal to ITAT (Income Tax Appellate Tribunal). Refund must be issued within specified time with interest. Search and seizure only with warrant. Taxpayer has right to cross-examine witnesses.",
        keywords: ["tax", "assessment", "appeal", "refund", "notice", "itat", "dispute", "income", "commissioner"],
        category: "general_civil",
        domain: "general_civil",
    },
    {
        id: "tax-3",
        act: "Income Tax Act, 1961",
        section: "Section 80C, 80D, 10",
        title: "Tax Deductions and Exemptions",
        content: "Section 80C: Deduction up to ₹1.5 lakh for PPF, ELSS, life insurance, home loan principal, tuition fees. Section 80D: Health insurance premium deduction up to ₹25,000 (₹50,000 for seniors). HRA exemption for salaried employees paying rent. New tax regime has lower rates but fewer deductions.",
        keywords: ["tax", "deduction", "80c", "80d", "exemption", "hra", "ppf", "elss", "insurance", "saving"],
        category: "general_civil",
        domain: "general_civil",
    },
    {
        id: "tax-4",
        act: "Goods and Services Tax Act, 2017",
        section: "Various",
        title: "GST Registration and Compliance",
        content: "GST registration mandatory for businesses with annual turnover above ₹40 lakh (₹20 lakh for services, ₹10 lakh for NE states). Input tax credit available on purchases used for business. Returns must be filed monthly/quarterly. Non-compliance attracts penalty up to ₹25,000. Anti-profiteering complaints can be filed if price reduction not passed to consumers.",
        keywords: ["gst", "tax", "registration", "invoice", "input", "credit", "return", "filing", "business"],
        category: "general_civil",
        domain: "general_civil",
    },
    {
        id: "tax-5",
        act: "Income Tax Act, 1961",
        section: "Section 194, 195, 197",
        title: "TDS — Tax Deducted at Source",
        content: "Employer must deduct TDS on salary. TDS on rent above ₹2.4 lakh/year. TDS on professional fees above ₹30,000. If excess TDS deducted, claim refund through ITR. TDS certificate (Form 16/16A) must be provided. Non-deduction of TDS attracts penalty and interest.",
        keywords: ["tds", "tax", "deducted", "source", "salary", "form 16", "refund", "employer", "certificate"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // CORPORATE LAW
    // ══════════════════════════════════════════════════════════
    {
        id: "corp-1",
        act: "Companies Act, 2013",
        section: "Section 7, 8",
        title: "Company Registration and Types",
        content: "Company can be registered as Private Limited (minimum 2 directors, 2 shareholders), Public Limited (minimum 3 directors, 7 shareholders), or One Person Company. Registration through MCA portal. Section 8 companies are for charitable/non-profit purposes. LLP (Limited Liability Partnership) is an alternative with simpler compliance.",
        keywords: ["company", "register", "incorporate", "private", "limited", "public", "llp", "business", "startup", "mca"],
        category: "corporate",
        domain: "corporate",
    },
    {
        id: "corp-2",
        act: "Companies Act, 2013",
        section: "Section 166, 241-242",
        title: "Director Duties and Shareholder Rights",
        content: "Directors must act in good faith, exercise due diligence, avoid conflicts of interest, and not make secret profits. Shareholders can file oppression and mismanagement petition before NCLT. Minority shareholders (10%+ holding) can challenge decisions prejudicial to their interest. Annual returns and financial statements are mandatory.",
        keywords: ["director", "shareholder", "board", "meeting", "rights", "oppression", "nclt", "company", "management"],
        category: "corporate",
        domain: "corporate",
    },
    {
        id: "corp-3",
        act: "Companies Act, 2013 / IBC, 2016",
        section: "Various",
        title: "Company Winding Up and Insolvency",
        content: "Company can be wound up voluntarily or by NCLT order. Under Insolvency and Bankruptcy Code (IBC), creditors can initiate Corporate Insolvency Resolution Process (CIRP) for default above ₹1 crore. Resolution must complete within 330 days. Employees' dues get priority in liquidation. Personal guarantors also covered under IBC.",
        keywords: ["insolvency", "bankruptcy", "winding", "liquidation", "nclt", "ibc", "creditor", "debt", "default", "company"],
        category: "corporate",
        domain: "corporate",
    },

    // ══════════════════════════════════════════════════════════
    // INTELLECTUAL PROPERTY — Trademark, Copyright, Patent
    // ══════════════════════════════════════════════════════════
    {
        id: "ip-1",
        act: "Trade Marks Act, 1999",
        section: "Section 27-30",
        title: "Trademark Registration and Infringement",
        content: "Trademark registration gives exclusive right to use the mark for goods/services. Apply online at ipindia.gov.in. Registration valid for 10 years (renewable). Infringement includes using identical/similar marks. Remedies: injunction, damages, account of profits. Passing off protects unregistered marks too. Criminal penalty for counterfeiting: up to 3 years imprisonment.",
        keywords: ["trademark", "brand", "logo", "name", "copy", "infringement", "registration", "counterfeit", "passing off", "intellectual"],
        category: "corporate",
        domain: "corporate",
    },
    {
        id: "ip-2",
        act: "Copyright Act, 1957",
        section: "Section 51-55",
        title: "Copyright Protection and Infringement",
        content: "Copyright automatically protects original literary, dramatic, musical, artistic works, films, and sound recordings. No registration needed (but advisable). Protection lasts lifetime + 60 years. Infringement includes copying, distributing, performing without permission. Fair use allowed for research, criticism, reporting. Criminal penalty: up to 3 years imprisonment and ₹2 lakh fine.",
        keywords: ["copyright", "copy", "piracy", "music", "film", "book", "software", "content", "creator", "original", "steal"],
        category: "corporate",
        domain: "corporate",
    },
    {
        id: "ip-3",
        act: "Patents Act, 1970",
        section: "Section 48, 104",
        title: "Patent Registration and Rights",
        content: "Patent grants exclusive right to make, use, sell an invention for 20 years. Must be novel, involve inventive step, and be capable of industrial application. Apply at ipindia.gov.in. Process takes 2-5 years. Compulsory licensing possible for public interest. Patent infringement suits filed in High Court.",
        keywords: ["patent", "invention", "innovate", "technology", "exclusive", "licence", "registration", "intellectual", "property"],
        category: "corporate",
        domain: "corporate",
    },

    // ══════════════════════════════════════════════════════════
    // ARBITRATION & ADR
    // ══════════════════════════════════════════════════════════
    {
        id: "arb-1",
        act: "Arbitration and Conciliation Act, 1996",
        section: "Section 7, 8, 11",
        title: "Arbitration Agreement and Procedure",
        content: "Disputes can be resolved through arbitration if agreement exists (written clause in contract). Court must refer parties to arbitration if valid agreement exists. Arbitrator appointed by mutual consent or by court. Award is binding like a court decree. Can be challenged under Section 34 only on limited grounds (public policy, fraud, bias).",
        keywords: ["arbitration", "dispute", "resolution", "agreement", "clause", "contract", "arbitrator", "award", "adr"],
        category: "contract",
        domain: "contract",
    },
    {
        id: "arb-2",
        act: "Legal Services Authorities Act, 1987",
        section: "Section 19-22",
        title: "Lok Adalat — Free Dispute Resolution",
        content: "Lok Adalat provides free, speedy settlement of disputes. No court fee. Award is final — no appeal. Covers motor accident claims, labour disputes, matrimonial disputes (except divorce), compoundable offences, and cases pending in court. Both parties must agree for settlement. Permanent Lok Adalats for public utility services.",
        keywords: ["lok adalat", "free", "settlement", "dispute", "court", "fee", "legal", "services", "adr", "mediation"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // FINANCIAL FRAUD — UPI, Card, Money Recovery
    // ══════════════════════════════════════════════════════════
    {
        id: "fraud-1",
        act: "IT Act, 2000 / RBI Guidelines / IPC",
        section: "Section 66C, 66D IT Act",
        title: "UPI and Online Banking Fraud",
        content: "If victim of UPI/net banking fraud: immediately call bank and block the account. Report within 3 days to limit liability. File complaint on cybercrime.gov.in and local police FIR. RBI mandates zero liability if reported within 3 working days and fraud is not due to customer negligence. Bank must credit amount within 10 days of reporting.",
        keywords: ["upi", "fraud", "online", "banking", "money", "stolen", "phishing", "otp", "transaction", "unauthorized", "scam", "payment"],
        category: "consumer",
        domain: "consumer",
    },
    {
        id: "fraud-2",
        act: "IT Act, 2000 / IPC",
        section: "Section 420 IPC / 66D IT Act",
        title: "Credit/Debit Card Fraud",
        content: "Card skimming, cloning, and unauthorized use is punishable with up to 3 years imprisonment. Immediately block card and inform bank. File FIR and report on cybercrime.gov.in. Dispute transaction with bank within 30 days. Bank must resolve within 90 days. If bank delays, approach Banking Ombudsman.",
        keywords: ["credit", "debit", "card", "fraud", "skimming", "atm", "unauthorized", "transaction", "stolen", "cloned"],
        category: "consumer",
        domain: "consumer",
    },
    {
        id: "fraud-3",
        act: "SARFAESI Act, 2002 / CPC",
        section: "Order 37 CPC / Various",
        title: "Money Recovery and Debt Collection",
        content: "To recover money lent: send legal notice demanding repayment. File money recovery suit in civil court (Summary Suit under Order 37 for written agreements). For amounts above ₹20 lakh, approach Debt Recovery Tribunal (DRT). Harassment by recovery agents is illegal — complain to RBI. Limitation period: 3 years from default date.",
        keywords: ["money", "recovery", "debt", "loan", "lent", "borrow", "repay", "legal notice", "due", "owed", "collection"],
        category: "contract",
        domain: "contract",
    },

    // ══════════════════════════════════════════════════════════
    // LIMITATION ACT — Time Limits
    // ══════════════════════════════════════════════════════════
    {
        id: "lim-1",
        act: "Limitation Act, 1963",
        section: "Various Articles of Schedule",
        title: "Time Limits for Filing Legal Cases",
        content: "Every legal case must be filed within a prescribed time limit. Key limits: Civil suit for money recovery — 3 years. Property suit — 12 years. Motor accident claim — 6 months. Consumer complaint — 2 years. Criminal complaint varies by offence. Cheque bounce (Section 138) — 30 days after notice expiry. Courts can condone delay if sufficient cause shown.",
        keywords: ["limitation", "time", "limit", "deadline", "filing", "case", "expired", "delay", "condonation", "period", "years"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // WILLS & SUCCESSION
    // ══════════════════════════════════════════════════════════
    {
        id: "will-1",
        act: "Indian Succession Act, 1925",
        section: "Section 59, 63",
        title: "Making a Valid Will",
        content: "Any person of sound mind aged 18+ can make a will. Must be in writing, signed by testator and attested by 2 witnesses. Registration is optional but advisable. Will can be revoked or modified anytime during lifetime. Codicil can add supplement to existing will. Oral wills (nuncupative) valid only for soldiers/airmen in service.",
        keywords: ["will", "testament", "property", "death", "heir", "beneficiary", "witness", "register", "estate", "succession"],
        category: "family",
        domain: "family",
    },
    {
        id: "will-2",
        act: "Indian Succession Act, 1925 / Hindu Succession Act",
        section: "Section 213, Various",
        title: "Probate and Will Execution",
        content: "Probate is a court-certified copy of the will confirming its validity. Mandatory in Mumbai, Kolkata, Chennai for immovable property. Executor named in will manages estate distribution. If no will (intestate), property devolves by personal law. Letters of Administration needed when no will exists. Disputes: Succession certificate from District Court.",
        keywords: ["probate", "executor", "estate", "succession", "certificate", "intestate", "administration", "court", "will"],
        category: "family",
        domain: "family",
    },

    // ══════════════════════════════════════════════════════════
    // PARTNERSHIP & LLP
    // ══════════════════════════════════════════════════════════
    {
        id: "part-1",
        act: "Indian Partnership Act, 1932 / LLP Act, 2008",
        section: "Section 4, 69 / Various",
        title: "Partnership Formation and Disputes",
        content: "Partnership formed by agreement (oral or written) between 2+ persons. Registration at Registrar of Firms is optional but non-registered firms cannot sue partners or third parties. Partners have unlimited liability. LLP provides limited liability — partners not personally liable for firm's debts. Disputes between partners can be resolved through arbitration or civil suit.",
        keywords: ["partnership", "partner", "firm", "business", "llp", "agreement", "liability", "dispute", "registration"],
        category: "corporate",
        domain: "corporate",
    },

    // ══════════════════════════════════════════════════════════
    // JUVENILE JUSTICE
    // ══════════════════════════════════════════════════════════
    {
        id: "juv-1",
        act: "Juvenile Justice (Care and Protection of Children) Act, 2015",
        section: "Section 3, 15, 18",
        title: "Juvenile Offenders and Child Protection",
        content: "Any person below 18 is a juvenile. Juveniles in conflict with law are dealt with by Juvenile Justice Board (JJB), not regular courts. Maximum detention: 3 years in observation home. For heinous offences by children aged 16-18, JJB may transfer to Children's Court. Child adoption regulated by Central Adoption Resource Authority (CARA). Child labour below age 14 is prohibited.",
        keywords: ["juvenile", "child", "minor", "underage", "offender", "adoption", "protection", "custody", "labour", "cara"],
        category: "criminal",
        domain: "criminal",
    },

    // ══════════════════════════════════════════════════════════
    // LAND ACQUISITION
    // ══════════════════════════════════════════════════════════
    {
        id: "land-1",
        act: "Right to Fair Compensation and Transparency in Land Acquisition Act, 2013",
        section: "Section 26-30",
        title: "Land Acquisition Compensation",
        content: "Government can acquire private land only for public purpose. Compensation must be at least 2x market value in urban areas, 4x in rural areas. Social Impact Assessment mandatory. 80% consent required for private projects, 70% for PPP projects. Rehabilitation and resettlement mandatory. Acquired land not used in 5 years must be returned. Challenge acquisition in High Court.",
        keywords: ["land", "acquisition", "government", "compensation", "property", "farmer", "seized", "market", "value", "rural"],
        category: "property",
        domain: "property",
    },

    // ══════════════════════════════════════════════════════════
    // TRAVEL & AIRLINES
    // ══════════════════════════════════════════════════════════
    {
        id: "travel-1",
        act: "Carriage by Air Act, 1972 / DGCA CAR",
        section: "Various",
        title: "Airline Passenger Rights and Compensation",
        content: "Flight cancelled: airline must offer full refund or alternate flight + meals/hotel if needed. Denied boarding due to overbooking: compensation up to ₹20,000 + alternate flight. Baggage lost/damaged: compensation as per airline liability (up to $1,131 for international flights). Complaints to airline first, then DGCA or Consumer Commission.",
        keywords: ["flight", "airline", "cancel", "delay", "baggage", "refund", "compensation", "ticket", "travel", "boarding", "airport"],
        category: "consumer",
        domain: "consumer",
    },
    {
        id: "travel-2",
        act: "Indian Railway Act, 1989 / Consumer Protection Act",
        section: "Various",
        title: "Railway Passenger Rights",
        content: "Full refund for PNR-confirmed tickets if train cancelled. TDR (Ticket Deposit Receipt) for partially completed journey. Compensation for delay over specified hours. E-ticket refund through IRCTC. Complaints on railmadad.indianrailways.gov.in. Overcharging by porters/vendors is actionable. Insurance of up to ₹10 lakh for accident.",
        keywords: ["train", "railway", "ticket", "refund", "irctc", "cancel", "delay", "pnr", "booking", "travel", "passenger"],
        category: "consumer",
        domain: "consumer",
    },

    // ══════════════════════════════════════════════════════════
    // CYBER STALKING & HARASSMENT
    // ══════════════════════════════════════════════════════════
    {
        id: "cyber-4",
        act: "IT Act, 2000 / IPC",
        section: "Section 354D IPC / 66A, 67 IT Act",
        title: "Cyber Stalking and Online Harassment",
        content: "Following a person online, sending repeated messages, monitoring internet/email usage, or posting threats/obscene content is cyber stalking — punishable with up to 3 years imprisonment. Publishing private photos without consent (revenge pornography) is punishable under IT Act Section 66E (up to 3 years). Report on cybercrime.gov.in.",
        keywords: ["stalking", "harassment", "online", "threat", "message", "social media", "cyber", "revenge", "photo", "privacy", "bullying"],
        category: "criminal",
        domain: "criminal",
    },

    // ══════════════════════════════════════════════════════════
    // STAMP DUTY & REGISTRATION
    // ══════════════════════════════════════════════════════════
    {
        id: "stamp-1",
        act: "Indian Stamp Act, 1899 / Registration Act, 1908",
        section: "Various",
        title: "Stamp Duty on Property and Documents",
        content: "Stamp duty is mandatory on property sale, gift, lease, mortgage, and certain agreements. Rates vary by state (typically 3-8% of property value). Documents not properly stamped are inadmissible as evidence. Deficit can be paid later with penalty. Registration of property documents at Sub-Registrar office within 4 months. E-stamping available in most states.",
        keywords: ["stamp", "duty", "registration", "property", "document", "sale", "deed", "sub-registrar", "fee", "transfer"],
        category: "property",
        domain: "property",
    },

    // ══════════════════════════════════════════════════════════
    // COMPETITION LAW
    // ══════════════════════════════════════════════════════════
    {
        id: "comp-1",
        act: "Competition Act, 2002",
        section: "Section 3, 4, 18",
        title: "Anti-Competitive Practices",
        content: "Agreements that fix prices, limit supply, or share markets are anti-competitive and void. Abuse of dominant position (predatory pricing, exclusive supply agreements, denying market access) is prohibited. Complaints to Competition Commission of India (CCI). CCI can impose penalty up to 10% of average turnover. Mergers above threshold require CCI approval.",
        keywords: ["competition", "monopoly", "cartel", "price fixing", "dominant", "market", "anti-competitive", "cci", "merger"],
        category: "corporate",
        domain: "corporate",
    },

    // ══════════════════════════════════════════════════════════
    // AGRICULTURE & FARMER RIGHTS
    // ══════════════════════════════════════════════════════════
    {
        id: "agri-1",
        act: "Various Agricultural Acts",
        section: "Various",
        title: "Farmer Rights and Agricultural Disputes",
        content: "Farmer can sell produce at any APMC mandi or private buyer. Crop insurance available under Pradhan Mantri Fasal Bima Yojana. Loan waiver schemes as per state government. Revenue court handles agricultural land disputes. Tenant farmer has protection against arbitrary eviction under state tenancy laws. PM-KISAN provides ₹6,000/year to small/marginal farmers.",
        keywords: ["farmer", "agriculture", "crop", "land", "mandi", "loan", "insurance", "tenant", "revenue", "kisan", "harvest"],
        category: "property",
        domain: "property",
    },

    // ══════════════════════════════════════════════════════════
    // PASSPORT & IMMIGRATION
    // ══════════════════════════════════════════════════════════
    {
        id: "passport-1",
        act: "Passports Act, 1967",
        section: "Section 5, 6, 10",
        title: "Passport Issues and Rights",
        content: "Every citizen has the right to a passport. Application through passportindia.gov.in. Normal processing: 30 days. Tatkal: 1-3 days (extra fee). Passport cannot be impounded except by order of court or under specific provisions. Denial/revocation can be challenged in High Court. Lost passport: file FIR and apply for re-issue. Minor's passport requires both parents' consent.",
        keywords: ["passport", "visa", "travel", "immigration", "apply", "renew", "lost", "impound", "tatkal", "document"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // ANTI-CORRUPTION
    // ══════════════════════════════════════════════════════════
    {
        id: "corrupt-1",
        act: "Prevention of Corruption Act, 1988",
        section: "Section 7, 12, 13",
        title: "Bribery and Corruption Complaints",
        content: "Demanding or accepting bribe by a public servant is punishable with 3-7 years imprisonment. Giving bribe is also an offence (unless compelled). Complaints can be filed with CBI, Lokpal (central), Lokayukta (state), or ACB (Anti-Corruption Bureau). Whistle-blower protection available under Whistle Blowers Protection Act. Disproportionate assets by public servants is also an offence.",
        keywords: ["bribe", "corruption", "government", "official", "public", "servant", "lokpal", "acb", "cbi", "complaint"],
        category: "criminal",
        domain: "criminal",
    },

    // ══════════════════════════════════════════════════════════
    // EVIDENCE LAW
    // ══════════════════════════════════════════════════════════
    {
        id: "evid-1",
        act: "Indian Evidence Act, 1872 / BSA 2023",
        section: "Section 65B, Various",
        title: "Electronic Evidence and Admissibility",
        content: "Electronic records (emails, WhatsApp messages, CCTV footage, screenshots) are admissible as evidence if accompanied by a Section 65B certificate. The certificate must be signed by a person in charge of the computer device. Audio/video recordings are admissible if verified. Unauthenticated electronic evidence is inadmissible. Burden of proof generally lies on the party making a claim.",
        keywords: ["evidence", "proof", "electronic", "whatsapp", "email", "recording", "screenshot", "witness", "court", "admissible", "65b"],
        category: "general_civil",
        domain: "general_civil",
        caseLaw: "Anvar P.V. v. P.K. Basheer (2014)",
    },

    // ══════════════════════════════════════════════════════════
    // MUSLIM PERSONAL LAW
    // ══════════════════════════════════════════════════════════
    {
        id: "muslim-1",
        act: "Muslim Personal Law (Shariat) Application Act, 1937",
        section: "Various",
        title: "Muslim Marriage, Divorce, and Inheritance",
        content: "Muslim marriage (nikah) is a civil contract. Mehr (dower) is wife's right. Triple talaq (talaq-e-biddat) is illegal and void — punishable with up to 3 years imprisonment. Wife can seek divorce through khula (by returning mehr) or judicial divorce. Inheritance follows Shariat: daughters get half the share of sons. Will can dispose only 1/3 of estate.",
        keywords: ["muslim", "marriage", "nikah", "divorce", "talaq", "mehr", "shariat", "inheritance", "islamic", "law"],
        category: "family",
        domain: "family",
        caseLaw: "Shayara Bano v. Union of India (2017)",
    },

    // ══════════════════════════════════════════════════════════
    // SPECIFIC RELIEF
    // ══════════════════════════════════════════════════════════
    {
        id: "relief-1",
        act: "Specific Relief Act, 1963",
        section: "Section 5, 6, 38",
        title: "Recovery of Possession and Injunctions",
        content: "Person dispossessed of immovable property without consent can file suit for recovery within 6 months (no need to prove title). Specific performance of contract can be ordered when monetary damages are inadequate. Perpetual injunction prevents future violation of rights. Temporary injunction protects during pendency of suit.",
        keywords: ["possession", "recovery", "injunction", "property", "dispossessed", "evict", "trespass", "relief", "court"],
        category: "property",
        domain: "property",
    },

    // ══════════════════════════════════════════════════════════
    // HUMAN RIGHTS
    // ══════════════════════════════════════════════════════════
    {
        id: "hr-1",
        act: "Protection of Human Rights Act, 1993",
        section: "Section 12-14",
        title: "Human Rights Commission Complaints",
        content: "Any person can file complaint of human rights violation to NHRC (National Human Rights Commission) or SHRC (State Commission). Covers custodial death, police torture, bonded labour, child trafficking. Complaint by post, email, or online at nhrc.nic.in. No fee required. NHRC can recommend compensation and prosecution of violators.",
        keywords: ["human", "rights", "nhrc", "commission", "violation", "torture", "police", "custodial", "death", "complaint"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // WATER & SEWAGE DISPUTES
    // ══════════════════════════════════════════════════════════
    {
        id: "water-1",
        act: "Various State Water Supply Acts / Municipal Laws",
        section: "Various",
        title: "Water Supply and Sewage Complaints",
        content: "Right to clean water is a fundamental right (Article 21). Municipal corporation must provide clean water supply. Complaints for contaminated water, irregular supply, or sewage overflow to municipal authority. If unresolved, approach Consumer Commission or file writ petition. Water connection cannot be cut without notice. Illegal water charges can be challenged.",
        keywords: ["water", "supply", "sewage", "municipal", "dirty", "contaminated", "connection", "pipeline", "complaint", "corporation"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // ROAD & TRAFFIC
    // ══════════════════════════════════════════════════════════
    {
        id: "traffic-1",
        act: "Motor Vehicles Act, 1988 (Amended 2019)",
        section: "Various",
        title: "Traffic Violations and Penalties",
        content: "Driving without licence: ₹5,000 fine. Without insurance: ₹2,000. Signal violation: ₹1,000-5,000. Drunk driving: ₹10,000 and/or 6 months imprisonment. Overspeeding: ₹1,000-2,000. Not wearing seatbelt: ₹1,000. Not wearing helmet: ₹1,000 + 3 months licence suspension. Hit and run: up to 10 years imprisonment. E-challans can be paid online or challenged.",
        keywords: ["traffic", "challan", "fine", "licence", "driving", "violation", "speed", "drunk", "helmet", "seatbelt", "penalty"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // SOCIAL SECURITY & WELFARE
    // ══════════════════════════════════════════════════════════
    {
        id: "welfare-1",
        act: "Social Security Code, 2020 / Various Welfare Acts",
        section: "Various",
        title: "Government Welfare Schemes and Entitlements",
        content: "Ayushman Bharat: Free healthcare up to ₹5 lakh/year for BPL families. PM-KISAN: ₹6,000/year for farmers. MGNREGA: 100 days guaranteed employment at minimum wage. Ration card entitlements under NFSA (5 kg foodgrains per person per month). PM Ujjwala: Free LPG connection. Complaints about scheme denial to District Collector or online grievance portals.",
        keywords: ["scheme", "government", "welfare", "ayushman", "ration", "card", "bpl", "subsidy", "benefit", "entitlement", "mgnrega"],
        category: "general_civil",
        domain: "general_civil",
    },

    // ══════════════════════════════════════════════════════════
    // WOMEN PROTECTION
    // ══════════════════════════════════════════════════════════
    {
        id: "women-1",
        act: "Various Women Protection Laws",
        section: "Various",
        title: "Women Safety Laws — Comprehensive Overview",
        content: "Key protections: Sexual harassment at workplace (POSH Act — ICC mandatory). Domestic violence (DV Act — protection, residence, monetary orders). Dowry harassment (498A IPC — cognizable offence). Eve teasing (354 IPC — Outraging modesty). Stalking (354D IPC — up to 3 years). Voyeurism (354C IPC — up to 7 years). Women helpline: 181. NCW complaint for gender discrimination.",
        keywords: ["women", "safety", "protection", "harassment", "eve", "teasing", "stalking", "voyeurism", "ncw", "helpline", "181"],
        category: "criminal",
        domain: "criminal",
    },

    // ══════════════════════════════════════════════════════════
    // EMPLOYMENT & WORKPLACE
    // ══════════════════════════════════════════════════════════
    {
        id: "lab-7",
        act: "Industrial Disputes Act, 1947 / Labour Code",
        section: "Section 2A, 10, 33C",
        title: "Industrial Disputes and Worker Rights",
        content: "Any dispute between employer and workmen relating to employment, non-employment, terms of employment, or conditions of labour is an industrial dispute. Workers can raise dispute through union or individually. Conciliation officer attempts settlement first. If failed, referred to Labour Court or Industrial Tribunal. Strikes and lockouts require 14 days notice in public utility services.",
        keywords: ["industrial", "dispute", "worker", "union", "strike", "lockout", "conciliation", "tribunal", "employment", "labour"],
        category: "labour",
        domain: "labour",
    },
    {
        id: "lab-8",
        act: "Employees' State Insurance Act, 1948",
        section: "Various",
        title: "ESI — Employee Health Insurance",
        content: "ESI provides medical, sickness, maternity, and disability benefits to employees earning up to ₹21,000/month. Employer contributes 3.25%, employee 0.75% of wages. Benefits include free medical treatment at ESI hospitals, paid sick leave, maternity leave (26 weeks), and disablement benefit. Dependants' benefit on death of insured person.",
        keywords: ["esi", "insurance", "medical", "health", "employee", "sickness", "maternity", "hospital", "benefit"],
        category: "labour",
        domain: "labour",
    },

    // ══════════════════════════════════════════════════════════
    // COOPERATIVE SOCIETY
    // ══════════════════════════════════════════════════════════
    {
        id: "coop-1",
        act: "Cooperative Societies Acts (State-wise)",
        section: "Various",
        title: "Cooperative Society Disputes",
        content: "Disputes between society and members, or between members, are resolved by Cooperative Court or Registrar of Cooperative Societies. Covers housing societies, credit societies, agricultural cooperatives. AGM mandatory annually. Committee elections must be fair. Financial audit mandatory. Members have right to inspect books and records.",
        keywords: ["cooperative", "society", "housing", "member", "committee", "dispute", "registrar", "agm", "election", "audit"],
        category: "property",
        domain: "property",
    },

    // ══════════════════════════════════════════════════════════
    // CONSUMER E-COMMERCE EXPANDED
    // ══════════════════════════════════════════════════════════
    {
        id: "ecom-1",
        act: "Consumer Protection (E-Commerce) Rules, 2020",
        section: "Various",
        title: "E-Commerce Consumer Rights — Detailed",
        content: "E-commerce platforms must display seller details, country of origin, return/refund policy, and grievance officer details. No flash sales that limit consumer choice. Price manipulation before sales is misleading. Platform liable for counterfeit products. Refund within stipulated time. Drip pricing (hidden charges revealed at checkout) is unfair trade practice. Complaints at consumerhelpline.gov.in or NCH helpline 1915.",
        keywords: ["ecommerce", "amazon", "flipkart", "online", "order", "delivery", "refund", "return", "counterfeit", "fake", "shopping"],
        category: "consumer",
        domain: "consumer",
    },
];
