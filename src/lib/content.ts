/**
 * Site content in one place.
 *
 * Everything here describes what the Ordanav platform does today. The
 * figures in the slideshow screens are an illustrative organisation,
 * labelled as an example wherever they appear. Real scores only ever come
 * from the readiness check, worked out from the visitor's own answers.
 *
 * Plan contents must match the platform: src/server/training/plans.ts,
 * src/server/training/catalogue.ts and src/server/security/modules.ts.
 */

export const company = {
  legal: "SolvvSpace Limited",
  number: "16153942",
  address: "55 Barkers Lane, Bedford, MK41 9ST",
  ico: "ZB939060",
  email: "admin@solvvspace.com",
  year: 2026,
};

/**
 * The Ordanav platform, on its own domain. NEXT_PUBLIC_APP_URL at build time
 * overrides it (for a test copy of the platform, say). The legal documents
 * live there, because the platform records which version each person agreed to.
 */
const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://app.ordanav.com").replace(/\/$/, "");
export const app = {
  url: appUrl,
  signIn: `${appUrl}/sign-in`,
  quote: `${appUrl}/request-quote`,
  privacy: `${appUrl}/legal/privacy`,
  terms: `${appUrl}/legal/terms`,
  processing: `${appUrl}/legal/processing`,
};

export const navLinks = [
  { id: "platform", label: "Platform" },
  { id: "management", label: "Security management" },
  { id: "plans", label: "Plans" },
  { id: "check", label: "Readiness assessment" },
];

/* ------------------------------------------------------------------ */
/* The example organisation shown in the slideshow.                    */
/* ------------------------------------------------------------------ */

export const report = {
  title: "Security management report",
  period: "Quarter to 31 December",
  rows: [
    { label: "IT controls met", value: "31 of 38", tone: "plain" },
    { label: "Staff holding Foundation", value: "84%", tone: "plain" },
    { label: "Suspicious emails reported", value: "12 this month", tone: "plain" },
    { label: "Incident plan last tested", value: "3 October", tone: "plain" },
    { label: "Risks above appetite", value: "2", tone: "signal" },
    { label: "Policies due for review", value: "1", tone: "plain" },
    { label: "Continuity actions open", value: "2", tone: "plain" },
  ],
} as const;


/* ------------------------------------------------------------------ */
/* The platform, feature by feature.                                   */
/* ------------------------------------------------------------------ */

export const features = {
  audit: {
    name: "IT controls audit",
    title: "Evidence-based IT general controls assessment.",
    body: "Eleven control areas, from user access and change management to network security, backups and finance systems. Each answer is supported by evidence and independently reviewed and scored by SolvvSpace.",
    points: ["47 controls across 11 areas", "Evidence held in the United Kingdom", "Independent review and scoring", "Prioritised remediation actions"],
    frameworks: ["Cyber Essentials", "ISO/IEC 27001 Annex A"],
  },
  training: {
    name: "Security awareness training",
    title: "Security awareness training with annual certification.",
    body: "Three progressive levels and five role-based tracks, each concluding with a checkpoint assessment and a certificate valid for twelve months.",
    points: ["Foundation, Practitioner and Advanced levels", "Tracks for finance, HR, executives, IT administrators and developers", "Assignment by department, with due dates and reminders", "Completion reporting for managers"],
    frameworks: ["ISO/IEC 27001 A.6.3", "UK GDPR"],
  },
  phishing: {
    name: "Phishing defence",
    title: "Outlook security add-in and phishing simulation.",
    body: "Employees report suspicious email directly from Outlook. Each report is analysed, the reporter receives a verdict, and administrators manage reports centrally or escalate them as incidents.",
    points: ["Outlook add-in for desktop, web and mobile", "Automated analysis with explained verdicts", "Central triage and escalation"],
    soon: "Phishing simulation with just-in-time training: available 2027.",
    frameworks: ["NCSC guidance"],
  },
  governance: {
    name: "Governance",
    title: "Security governance and management reporting.",
    body: "A security charter, defined roles and responsibilities, a policy register with review cycles, and a risk appetite approved by leadership, reported to leadership each quarter.",
    points: ["Charter, roles and responsibilities", "Policy register with owners and review dates", "Quarterly security management report"],
    frameworks: ["CISM-aligned", "ISO/IEC 27001 clause 5"],
  },
  incidents: {
    name: "Incident response",
    title: "Incident response with regulatory deadlines built in.",
    body: "Playbooks for the most common incident types, a decision timeline for every incident, and the 72-hour notification window for personal data breaches.",
    points: ["Playbooks for phishing, ransomware, account compromise and device loss", "72-hour ICO notification tracking", "Tabletop exercises"],
    frameworks: ["UK GDPR Article 33", "NCSC guidance"],
  },
  risk: {
    name: "Risk and continuity",
    title: "Risk management and business continuity.",
    body: "A risk register assessed against approved appetite, business impact analysis with recovery objectives, and continuity plans that are exercised and reviewed.",
    points: ["Risk register with financial impact", "Business impact analysis and recovery objectives", "Continuity plans and exercises"],
    frameworks: ["CISM-aligned", "ISO/IEC 27001 clause 6.1"],
  },
} as const;

/** The security management hub: what sits at the centre, and what it delivers. */
export const hub = {
  title: "Security management",
  lede: "One programme at the centre, delivering every control, record and report your organisation is accountable for.",
  nodes: [
    { name: "IT controls audit", detail: "47 controls, reviewed" },
    { name: "Security awareness", detail: "3 levels, 5 role tracks" },
    { name: "Phishing defence", detail: "Outlook add-in and simulation" },
    { name: "Governance", detail: "Charter, roles and policies" },
    { name: "Management reporting", detail: "Quarterly security position" },
    { name: "Risk management", detail: "Register against appetite" },
    { name: "Incident response", detail: "Playbooks, 72-hour clock" },
    { name: "Business continuity", detail: "Impact analysis, plans, tests" },
  ],
};

/** Recognised practice the platform is built on. Named, not claimed as certification. */
export const frameworks = [
  { name: "ISO/IEC 27001:2022", note: "Information security management" },
  { name: "Cyber Essentials", note: "UK government-backed technical controls" },
  { name: "NCSC guidance", note: "UK National Cyber Security Centre" },
  { name: "UK GDPR", note: "Data protection and breach notification" },
  { name: "CISM practice", note: "Governance, risk, programme and incident management" },
];

/* ------------------------------------------------------------------ */
/* Readiness check                                                     */
/* ------------------------------------------------------------------ */

export { band, orgQuestions, type Option, type Question } from "./quick-check";

/* ------------------------------------------------------------------ */
/* How it starts: a real sequence, so it's numbered.                   */
/* ------------------------------------------------------------------ */

export const startSteps = [
  { title: "Quotation", body: "Issued by SolvvSpace for your organisation's size and plan, normally within two working days." },
  { title: "Invoice and set-up", body: "Payment by bank transfer. Your organisation is provisioned on receipt." },
  { title: "Deployment", body: "People, departments, training assignments and the Outlook add-in." },
  { title: "Assessment and reporting", body: "Controls audit, independent review and quarterly security management reporting." },
];

/* ------------------------------------------------------------------ */
/* Plans. Prices are by quote.                                         */
/* ------------------------------------------------------------------ */

export type PlanKey = "bronze" | "silver" | "gold";

export const plans: { key: PlanKey; name: string; who: string; adds: string[]; from?: string }[] = [
  {
    key: "bronze",
    name: "Bronze",
    who: "Foundational assurance",
    adds: ["IT controls audit with independent review", "Foundation level training and certification", "Outlook security add-in", "Training assignment and reminders"],
  },
  {
    key: "silver",
    name: "Silver",
    who: "Organisation-wide awareness",
    from: "Bronze",
    adds: ["Practitioner level training and certification", "Five role-based training tracks"],
  },
  {
    key: "gold",
    name: "Gold",
    who: "Governance and management assurance",
    from: "Silver",
    adds: ["Advanced level training and certification", "Governance and security management reporting", "Risk register", "Incident response", "Business continuity"],
  },
];

/* ------------------------------------------------------------------ */
/* Your data                                                            */
/* ------------------------------------------------------------------ */

export const trust = [
  { title: "UK data residency", body: "Records, evidence and reported email are stored in the United Kingdom, including backups." },
  { title: "Tenant isolation", body: "Each organisation's data is separated at database level." },
  { title: "Limited retention", body: "Reported email content is deleted after 90 days." },
  { title: "Passwordless sign-in", body: "One-time codes or Microsoft account sign-in." },
];
