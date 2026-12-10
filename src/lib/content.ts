/**
 * Site content in one place.
 *
 * Everything here describes what the Ordanav platform does today. The
 * figures in tiles and the board report are an illustrative organisation,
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
  { id: "report", label: "Board report" },
  { id: "plans", label: "Plans" },
  { id: "check", label: "Readiness check" },
];

/* ------------------------------------------------------------------ */
/* The example organisation shown in the hero and the board report.    */
/* ------------------------------------------------------------------ */

export const report = {
  title: "Board report",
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

/** The full report, as it appears in its own section. */
export const fullReport = {
  sections: [
    {
      area: "IT controls audit",
      status: "31 of 38 controls met. Reviewed by SolvvSpace in November.",
      actions: ["Apply critical updates within 14 days", "Turn on MFA for the two remaining shared mailboxes"],
      tone: "signal",
    },
    {
      area: "People",
      status: "84% of staff hold a current Foundation certificate. Finance has the Finance and payments track due on 24 December.",
      actions: ["Chase six overdue new starters"],
      tone: "calm",
    },
    {
      area: "Phishing",
      status: "12 suspicious emails reported this month, all checked within the hour. One was a real attempt to divert a supplier payment, and was stopped.",
      actions: [],
      tone: "calm",
    },
    {
      area: "Risk",
      status: "14 risks on the register. Two sit above the appetite the board agreed: supplier payment fraud and an unsupported finance server.",
      actions: ["Decide whether to fund replacing the finance server this quarter"],
      tone: "alarm",
    },
    {
      area: "Incidents and continuity",
      status: "Incident plan tested on 3 October. Payroll can be back within 24 hours; two recovery actions are still open.",
      actions: [],
      tone: "calm",
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* The platform, feature by feature.                                   */
/* ------------------------------------------------------------------ */

export const features = {
  audit: {
    name: "IT audit controls",
    title: "An IT controls audit with evidence behind every answer.",
    body: "Your team works through the controls section by section, attaching policies and screenshots as they go. SolvvSpace reviews it with you, scores it, and publishes the actions that matter most.",
    points: [
      "Access, backups, patching, devices, incidents, suppliers and more",
      "Evidence files kept in the United Kingdom",
      "Reviewed and scored by SolvvSpace, not just a self-assessment",
      "Actions carried straight into your board report",
    ],
  },
  training: {
    name: "Security awareness training",
    title: "Training built on real situations, with certificates that mean something.",
    body: "Short courses with exercises: spot the warning signs in an email, choose what to do when the chief executive calls. Each level ends in a checkpoint and a yearly certificate.",
    points: [
      "Foundation, Practitioner and Advanced levels",
      "Role tracks for finance, HR, leaders, IT administrators and developers",
      "Required training by department, with due dates and reminders",
      "Team progress your managers can see at a glance",
    ],
  },
  phishing: {
    name: "Phishing reports",
    title: "One button in Outlook. Every report checked, and every reporter thanked.",
    body: "Staff report a suspicious email from Outlook in one click. Ordanav checks it, tells them what it found and why, and gives your admins one place to deal with it, or to turn it into an incident.",
    points: [
      "Ordanav for Outlook, on desktop, web and mobile",
      "An instant verdict with the warning signs explained",
      "Admins triage reports and warn the organisation",
    ],
    soon: "Phishing simulations, with a lesson for anyone who clicks: coming in 2027.",
  },
  governance: {
    name: "Governance",
    title: "Who is responsible, which policies apply, and how much risk you'll accept.",
    body: "A security charter, named roles, policies with review dates, and a risk appetite agreed by your board. The things an auditor or funder asks for first, in one place.",
    points: ["Charter and named roles", "Policies with owners and review dates", "Risk appetite agreed by leadership"],
  },
  incidents: {
    name: "Incidents",
    title: "When something goes wrong, a plan that tells everyone what to do.",
    body: "Step-by-step playbooks for the incidents that hit organisations most, a timeline of every decision, and the 72-hour clock for telling the ICO when personal data is involved.",
    points: ["Playbooks for phishing, ransomware, lost devices and more", "The ICO 72-hour clock", "Tabletop exercises to test the plan"],
  },
  risk: {
    name: "Risks and continuity",
    title: "Risks scored against your appetite, and a plan to keep going.",
    body: "A risk register that shows which risks sit above what your board will accept, and a continuity plan built from how quickly each service needs to be back.",
    points: ["Risk register with the money view", "Business impact analysis and recovery objectives", "Continuity plan and tests"],
  },
} as const;

/* ------------------------------------------------------------------ */
/* Readiness check                                                     */
/* ------------------------------------------------------------------ */

export { band, orgQuestions, type Option, type Question } from "./quick-check";

/* ------------------------------------------------------------------ */
/* How it starts: a real sequence, so it's numbered.                   */
/* ------------------------------------------------------------------ */

export const startSteps = [
  { title: "Request a quote", body: "Tell us about your organisation. SolvvSpace replies with a quote for your size and plan, usually within two working days." },
  { title: "Pay the invoice", body: "By bank transfer. As soon as payment arrives, we set up your organisation and send you a link to sign in." },
  { title: "Invite your team", body: "Add people and departments, choose the training each one needs, and give staff the Outlook add-in." },
  { title: "Audit, review, report", body: "Complete the audit, SolvvSpace reviews it with you, and your board report stays current from then on." },
];

/* ------------------------------------------------------------------ */
/* Plans. Prices are by quote.                                         */
/* ------------------------------------------------------------------ */

export type PlanKey = "bronze" | "silver" | "gold";

export const plans: { key: PlanKey; name: string; who: string }[] = [
  { key: "bronze", name: "Bronze", who: "Getting the basics on record" },
  { key: "silver", name: "Silver", who: "Good habits across every team and role" },
  { key: "gold", name: "Gold", who: "Reporting to a board, auditors or funders" },
];

export const planRows: { group: string; rows: { label: string; on: PlanKey[] }[] }[] = [
  {
    group: "Assess",
    rows: [
      { label: "IT controls audit, reviewed and scored by SolvvSpace", on: ["bronze", "silver", "gold"] },
      { label: "Evidence uploads, held in the UK", on: ["bronze", "silver", "gold"] },
    ],
  },
  {
    group: "People",
    rows: [
      { label: "Foundation level: 8 courses and a certificate", on: ["bronze", "silver", "gold"] },
      { label: "Practitioner level: 8 courses and a certificate", on: ["silver", "gold"] },
      { label: "Role tracks: finance, HR, leaders, IT administrators, developers", on: ["silver", "gold"] },
      { label: "Advanced level: 4 courses and a certificate", on: ["gold"] },
      { label: "Required training by department, due dates and reminders", on: ["bronze", "silver", "gold"] },
      { label: "Ordanav for Outlook: report suspicious emails", on: ["bronze", "silver", "gold"] },
    ],
  },
  {
    group: "Govern and respond",
    rows: [
      { label: "Governance: charter, roles, policies and risk appetite", on: ["gold"] },
      { label: "Board report", on: ["gold"] },
      { label: "Risk register scored against your appetite", on: ["gold"] },
      { label: "Incident response, the ICO clock and tabletop exercises", on: ["gold"] },
      { label: "Business continuity: impact analysis, plan and tests", on: ["gold"] },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Your data                                                            */
/* ------------------------------------------------------------------ */

export const trust = [
  { title: "Held in the United Kingdom", body: "Your organisation's records, evidence and reported emails are stored in the UK, backups included." },
  { title: "SolvvSpace sees only what you send", body: "Your audit once you submit it, and a reported email only if an admin sends it to us." },
  { title: "Reported emails don't linger", body: "The email and its contents are deleted after 90 days. Who reported it, when, and the outcome remain." },
  { title: "No passwords to steal", body: "People sign in with a one-time code to their work email, or their Microsoft account." },
];
