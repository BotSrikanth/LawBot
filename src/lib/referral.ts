// ============================================================
// Referral Data — NALSA and state legal aid contacts
// ============================================================

import { ReferralInfo } from "@/types";

export const referralContacts: ReferralInfo[] = [
    {
        name: "National Legal Services Authority (NALSA)",
        type: "NALSA",
        phone: "15100",
        email: "nalaboratory@nic.in",
        website: "https://nalsa.gov.in",
        address: "12/11, Jamnagar House, Shahjahan Road, New Delhi - 110011",
    },
    {
        name: "Delhi State Legal Services Authority",
        type: "State Legal Services",
        phone: "011-23384781",
        website: "https://dslsa.org",
        state: "Delhi",
    },
    {
        name: "Maharashtra State Legal Services Authority",
        type: "State Legal Services",
        phone: "022-22027078",
        website: "https://mahalsa.gov.in",
        state: "Maharashtra",
    },
    {
        name: "Tamil Nadu State Legal Services Authority",
        type: "State Legal Services",
        phone: "044-25341566",
        website: "https://tnslsa.org",
        state: "Tamil Nadu",
    },
    {
        name: "Karnataka State Legal Services Authority",
        type: "State Legal Services",
        phone: "080-22110609",
        website: "https://kslsa.kar.nic.in",
        state: "Karnataka",
    },
    {
        name: "Uttar Pradesh State Legal Services Authority",
        type: "State Legal Services",
        phone: "0522-2209219",
        website: "https://upslsa.up.nic.in",
        state: "Uttar Pradesh",
    },
    {
        name: "West Bengal State Legal Services Authority",
        type: "State Legal Services",
        phone: "033-22143127",
        website: "https://wbslsa.org",
        state: "West Bengal",
    },
    {
        name: "Tele-Law (Free Legal Advice)",
        type: "Helpline",
        phone: "1800-180-1551",
        website: "https://tele-law.in",
    },
    {
        name: "Consumer Helpline",
        type: "Helpline",
        phone: "1800-11-4000",
        website: "https://consumerhelpline.gov.in",
    },
    {
        name: "Women Helpline",
        type: "Helpline",
        phone: "181",
        website: "https://ncw.nic.in",
    },
];

/** Get all referral contacts, optionally filtered by state */
export function getReferrals(state?: string): ReferralInfo[] {
    if (!state) return referralContacts;
    return referralContacts.filter(
        (r) => !r.state || r.state.toLowerCase() === state.toLowerCase()
    );
}
