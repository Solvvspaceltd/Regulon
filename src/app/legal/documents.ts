import { COMPANY } from "./company";

/**
 * The legal documents, as plain data so wording can change without touching
 * layout. Each block is a paragraph, a list, or a two-column table. Email
 * addresses and https:// links in text are made into links when shown.
 *
 * When the wording of the privacy notice or terms changes, bump its version
 * in src/server/policy.ts: everyone is asked to agree again on their next
 * visit. The processing terms form part of the terms, so a change there
 * bumps the terms version.
 *
 * Every commitment here must match what the platform actually does. If the
 * platform changes (a new supplier, a new retention period, a new kind of
 * data), change the document in the same release.
 */

export type Block = string | { list: string[] } | { table: [string, string][] };
export type Section = { id: string; title: string; blocks: Block[] };
export type LegalDoc = { title: string; intro: string; sections: Section[] };

const C = COMPANY;

export const PRIVACY: LegalDoc = {
  title: "Privacy notice",
  intro: `This notice explains what personal information Ordanav holds, why, who can see it, how long we keep it, and your rights. Ordanav is provided by ${C.legal}.`,
  sections: [
    {
      id: "who",
      title: "Who we are",
      blocks: [
        `${C.legal} ("SolvvSpace", "we") provides Ordanav. We're a company registered in England and Wales, number ${C.number}, at ${C.address}. We're registered with the Information Commissioner's Office (ICO), reference ${C.ico}.`,
        `For anything about your personal information, email ${C.email}.`,
      ],
    },
    {
      id: "roles",
      title: "Two roles: for your organisation, and for ourselves",
      blocks: [
        "Most of what's in Ordanav is there because your organisation uses it: audits, training records, reported emails, incidents, risks and plans. For that information, your organisation is the controller. It decides why the information is used, and we act on its instructions as its processor, under the data processing terms that form part of our agreement with it. If you have a question about that information, or want to use your rights over it, contact your organisation first. We'll help it respond.",
        "For a smaller set of information, we're the controller ourselves: your account and how you sign in, keeping Ordanav secure, the emails we send you about your account, quotes and invoices, and assessments people ask for on our website.",
      ],
    },
    {
      id: "what",
      title: "What we hold",
      blocks: [
        {
          table: [
            ["Your account", "Your name, work email address, how you sign in (for example, a Microsoft work account identifier), the region you chose, the documents you've agreed to and when."],
            ["Your organisation's work", "Audit answers and the files uploaded as evidence, governance records, risks, business continuity plans, incidents and their timelines, departments and who's in them, and notes your team adds."],
            ["Training", "Which lessons you've completed, quiz and checkpoint scores, certificates, training your organisation requires of you or assigns to you, and reminder emails sent."],
            ["Reported emails", "When you report a suspicious email with the Outlook add-in: the email itself, including its sender, recipients, contents and attachments, what you told us about it, and the results of our checks."],
            ["Security records", "Signed-in sessions with the type of device and browser, a one-way scrambled form of your IP address (not the address itself), and a record of important actions, such as who changed a setting or published a report."],
            ["Quotes and billing", "Your organisation's name and details, your name, work email and message when you ask for a quote, and the quotes and invoices that follow."],
            ["Website assessments", "If you take an assessment on our website and ask for the report by email: your email address and your answers."],
          ],
        },
        "We don't ask for sensitive information such as health details. Please don't put any into free-text notes unless your organisation's own process requires it. Reported emails can contain anything their senders wrote, so we keep them for a short, fixed time (see How long we keep it).",
      ],
    },
    {
      id: "why",
      title: "Why we use it, and our lawful basis",
      blocks: [
        "Where we act for your organisation, we use information only to provide Ordanav to it, as our agreement says. Your organisation decides its own lawful basis for that.",
        "Where we're the controller:",
        {
          list: [
            "To run your account, sign you in and send emails you need, such as sign-in codes, training reminders and notices about your account: this is necessary for the agreement with you and your organisation, and in our legitimate interests in providing a working service.",
            "To keep Ordanav secure, prevent misuse and investigate problems: our legitimate interests, and yours, in a secure service.",
            "To prepare quotes, issue invoices and keep accounting records: steps before an agreement, the agreement itself, and our legal obligations to keep financial records.",
            "To send you an assessment report you asked for on our website: because you asked us to.",
            "To understand how Ordanav is used and improve it, using counts and summaries rather than looking at individuals: our legitimate interests.",
          ],
        },
        "We don't sell personal information, and we don't use it for advertising or to make automated decisions with legal or similarly significant effects on anyone.",
      ],
    },
    {
      id: "who-sees",
      title: "Who can see it",
      blocks: [
        {
          list: [
            "You see your own training, certificates and anything you're given access to in your organisation.",
            "Your organisation's owners and admins see its records, including team training progress and the emails people report. They decide who else in the organisation sees what.",
            "SolvvSpace reviewers see an audit only when your organisation submits it for review, and a reported email only when your organisation's admins send it to us. Our staff can also see account details where they need to, to support your organisation when it asks, or to keep the service secure. Access is limited to named staff and recorded.",
            "Our hosting supplier, Microsoft, runs the servers, database, file storage and email sending (Microsoft Azure, in the United Kingdom). It acts on our instructions under its data protection terms and can't use the information for its own purposes.",
            "Your organisation's Microsoft 365 runs the Outlook add-in. Reports go straight from it to Ordanav.",
            "We'd share information with others only where the law requires it, for example a court order, or with professional advisers under a duty of confidentiality.",
          ],
        },
      ],
    },
    {
      id: "where",
      title: "Where it's held",
      blocks: [
        "Ordanav stores its data in the United Kingdom, including backups. If you're in Sierra Leone, your account and your organisation's data are stored in the UK too, with the same protection UK users receive, and you agree to that when you set up your account.",
        "To deliver email, Microsoft's email service may pass messages through its systems outside the UK. Where that happens, it's covered by Microsoft's data protection terms and the safeguards UK law requires for international transfers.",
      ],
    },
    {
      id: "how-long",
      title: "How long we keep it",
      blocks: [
        {
          table: [
            ["Your account", "Until you delete it, which you can do at any time from Settings. If your organisation removes you, you lose access to its records straight away."],
            ["Your organisation's records, including training records and certificates", "For as long as your organisation subscribes, and then for 90 days so it can download them, after which we delete them. Your organisation can ask us to delete them sooner."],
            ["Reported emails", "90 days from when they're reported. Then the email, its attachments, sender, subject and notes are deleted. A record that a report was made, who made it, the verdict and how it was handled stays with your organisation's records."],
            ["Security records", "Detailed server logs for 90 days. The record of important actions is kept with your organisation's records, so it can show who did what."],
            ["Quotes", "If you don't go ahead, 12 months from your request. If you do, with your organisation's records."],
            ["Invoices and accounting records", "Six years after the end of the financial year they relate to, as UK law requires."],
            ["Website assessment reports", "Up to 12 months. If you asked earlier to hear when our personal app launches, until then or until you use the stop link in our email, whichever comes first."],
            ["Backups", "Deleted information can remain in encrypted backups for up to 35 days before it's overwritten."],
          ],
        },
      ],
    },
    {
      id: "rights",
      title: "Your rights",
      blocks: [
        "You have the right to ask for a copy of your personal information, to have it corrected, deleted or restricted, to object to how we use it, and to receive it in a format you can take elsewhere. Some rights depend on the circumstances.",
        "You can download everything held about your account, and delete your account, from Settings. For anything else, email us. For your organisation's records, contact your organisation first; we'll help it respond. We'll reply within one month.",
        `If you're unhappy with how we've handled your information, please tell us first at ${C.email}. You can also complain to the Information Commissioner's Office at https://ico.org.uk or on 0303 123 1113.`,
      ],
    },
    {
      id: "cookies",
      title: "Cookies",
      blocks: [
        "Ordanav uses only the cookies it needs to work: one that keeps you signed in, and ones that protect forms and sign-in against misuse. There are no analytics, advertising or tracking cookies, so there's nothing to accept or refuse.",
      ],
    },
    {
      id: "security",
      title: "How we protect it",
      blocks: [
        "Data is encrypted when it travels and when it's stored. Each organisation's records are kept apart at the database level, so one organisation can't see another's. Staff access is limited and recorded, and backups are kept in the UK. Our data processing terms set out the full list of measures.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this notice",
      blocks: [
        "When we change this notice, we update the version at the top and ask you to read and agree to it the next time you sign in.",
      ],
    },
  ],
};

export const TERMS: LegalDoc = {
  title: "Terms of use",
  intro: `These terms cover using Ordanav, and the subscription an organisation takes out for it. Ordanav is provided by ${C.legal}, company number ${C.number}, ${C.address}. Ordanav is for organisations: it isn't sold to consumers.`,
  sections: [
    {
      id: "parties",
      title: "Who these terms are between",
      blocks: [
        `Part 1 applies to everyone who uses Ordanav. Part 2 applies to the organisation that subscribes ("your organisation"), alongside the quote it accepts. Where they differ, the quote wins, then these terms. The data processing terms at /legal/processing form part of the agreement with your organisation.`,
      ],
    },
    {
      id: "using",
      title: "Part 1. Using Ordanav",
      blocks: [
        {
          list: [
            "Keep your sign-in to yourself. Don't share your account or sign-in codes. Tell your organisation's admin, or us, straight away if you think someone else has used it.",
            "Use Ordanav only for your organisation's work, and only in ways the law allows.",
            "Don't try to get into parts of Ordanav or information you haven't been given access to, interfere with it, overload it, or copy it with automated tools.",
            "Don't upload anything harmful, apart from reporting suspicious emails with the Outlook add-in, which is what it's for.",
            "Our training content, assessments and guidance are for your organisation's own use while it subscribes. Don't republish or resell them.",
          ],
        },
        "Ordanav gives practical guidance on security, governance and risk. It isn't legal advice, and a certificate shows that someone completed training, not that an attack can't succeed. Decisions your organisation makes remain its own.",
        "We may suspend an account that's being misused or is putting others at risk, and will tell the person and their organisation why, unless the law or security stops us.",
      ],
    },
    {
      id: "subscription",
      title: "Part 2. Subscriptions",
      blocks: [
        {
          list: [
            "How it starts: your organisation asks for a quote, we send a quote and an invoice, and the subscription starts when we receive payment. We then send a link to sign in.",
            "How you pay: by bank transfer, using the details and reference on the invoice. Prices are as shown on the quote.",
            "How long it lasts: for the period on the quote, or 12 months if the quote doesn't say. Before it ends, we send a renewal quote. Nothing renews or is charged automatically.",
            "Changing plan: ask us. If you move up during a period, we'll quote for the difference. Moving down takes effect at renewal.",
            "Ending it: your organisation can choose not to renew. We can end a subscription if an invoice is unpaid 30 days after its due date and we've reminded your organisation, or if your organisation seriously breaks these terms and doesn't put it right within 14 days of us asking. Fees already paid aren't refunded for the rest of a period, unless we end the subscription without either of those reasons.",
            "Your data at the end: your organisation can download its records for 90 days after the subscription ends. After that we delete them, as the data processing terms describe.",
          ],
        },
      ],
    },
    {
      id: "org-duties",
      title: "Your organisation's responsibilities",
      blocks: [
        {
          list: [
            "Deciding who to invite, and removing people who leave.",
            "Having a lawful basis to use its staff's information in Ordanav, and telling its staff it uses Ordanav. Pointing them to our privacy notice is a good start.",
            "Setting up the Outlook add-in and anything else in its own systems that Ordanav relies on, with the permissions those need.",
            "Making sure the information it adds is accurate and that it's allowed to add it.",
          ],
        },
      ],
    },
    {
      id: "ours",
      title: "What we provide",
      blocks: [
        "We'll provide Ordanav with reasonable skill and care, keep it secure, and keep improving it. We aim for it to be available all the time, but it may sometimes be unavailable for maintenance or problems outside our control. We'll tell your organisation in advance about planned work that's likely to cause disruption.",
        "Ordanav, its content and its software belong to SolvvSpace. Your organisation's information belongs to your organisation. We use it only to provide Ordanav, as the data processing terms say.",
      ],
    },
    {
      id: "liability",
      title: "Liability",
      blocks: [
        "Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud, or for anything else the law doesn't allow to be limited.",
        "Otherwise, neither we nor your organisation is liable for loss of profits, revenue, business or goodwill, or for indirect loss. Each side's total liability under the agreement in any 12 months is limited to the fees your organisation paid for Ordanav in the 12 months before the event.",
        "Ordanav helps reduce security risk, but no service can prevent every attack. We're not responsible for incidents in your organisation's own systems, or for decisions made using Ordanav's guidance.",
      ],
    },
    {
      id: "general",
      title: "General",
      blocks: [
        "We may update these terms. We'll tell your organisation's owners at least 30 days before a change that affects them materially, and ask users to agree again on their next visit. A change doesn't apply to a period already paid for if it would make that period worse for your organisation, unless the law requires it.",
        "These terms are governed by the law of England and Wales, and the courts of England and Wales deal with any dispute. We'll always try to resolve a problem by talking first.",
        `Questions about these terms: ${C.email}.`,
      ],
    },
  ],
};

export const PROCESSING: LegalDoc = {
  title: "Data processing terms",
  intro: `These terms form part of the agreement between ${C.legal} ("SolvvSpace") and each organisation that subscribes to Ordanav ("the customer"). They meet the requirements of Article 28 of the UK GDPR for the personal data SolvvSpace processes on the customer's behalf.`,
  sections: [
    {
      id: "scope",
      title: "1. What's processed",
      blocks: [
        {
          table: [
            ["Subject matter and duration", "Providing Ordanav to the customer, for the length of the subscription and the 90 days after it ends."],
            ["Nature and purpose", "Storing, organising, displaying, analysing and sending information so the customer can run audits, training, phishing reporting, incident response, risk, governance and continuity work."],
            ["Personal data", "Names, work email addresses and sign-in identifiers; roles and departments; training progress, scores and certificates; audit answers and evidence; incident, risk and plan records; reported emails and their contents; security records of actions taken."],
            ["Special category data", "Not intended. The customer shouldn't add it unless its own process requires it. Reported emails may contain anything their senders wrote."],
            ["Data subjects", "The customer's staff, volunteers, trustees and contractors who use Ordanav, and people named in records the customer adds or in emails reported to it."],
          ],
        },
      ],
    },
    {
      id: "duties",
      title: "2. SolvvSpace's commitments",
      blocks: [
        {
          list: [
            "Process the data only on the customer's documented instructions, which are these terms and the customer's use of Ordanav, unless UK law requires otherwise, in which case SolvvSpace will tell the customer first unless the law forbids it. SolvvSpace will tell the customer if it believes an instruction breaks data protection law.",
            "Make sure everyone authorised to process the data is bound by confidentiality.",
            "Keep the security measures in section 4 in place, and keep them appropriate to the risk.",
            "Help the customer respond to people exercising their rights, mainly through Ordanav's own tools for viewing, downloading and deleting data.",
            "Tell the customer without undue delay, and in any case within 48 hours, after becoming aware of a personal data breach affecting the customer's data, with the information the customer needs to meet its own duties.",
            "Help the customer with data protection impact assessments and consultations with the ICO, where they concern Ordanav.",
            "At the end of the subscription, let the customer download its data for 90 days, then delete it, apart from copies the law requires SolvvSpace to keep. Backups are overwritten within 35 days after that.",
            "Make available the information needed to show these commitments are met, and allow audits by the customer or an auditor it appoints, on reasonable notice, no more than once a year unless there's been a breach.",
          ],
        },
      ],
    },
    {
      id: "subprocessors",
      title: "3. Sub-processors and transfers",
      blocks: [
        "The customer authorises SolvvSpace to use these sub-processors:",
        {
          table: [
            ["Microsoft Ireland Operations Limited and its affiliates", "Microsoft Azure: hosting, database, file storage, backups, logs and email delivery. Data stored in the United Kingdom."],
          ],
        },
        "SolvvSpace will give the customer at least 30 days' notice of a new sub-processor, by email to its owners. If the customer has a reasonable data protection objection and SolvvSpace can't resolve it, the customer may end its subscription and receive a refund of fees for the unused part of the period. Each sub-processor is bound by data protection terms at least as protective as these, and SolvvSpace remains responsible for it.",
        "Customer data is stored in the United Kingdom. It's transferred outside the UK only where UK law allows, with the safeguards it requires.",
      ],
    },
    {
      id: "security",
      title: "4. Security measures",
      blocks: [
        {
          list: [
            "Hosting in Microsoft Azure data centres in the United Kingdom.",
            "Encryption in transit (TLS) and at rest for the database, files and backups.",
            "Each organisation's records kept apart by database row-level security, so one organisation can't read another's.",
            "Sign-in by one-time email codes or an established sign-in provider such as Microsoft, with no passwords stored by Ordanav.",
            "Staff access limited to named people who need it, and recorded.",
            "IP addresses stored only in scrambled one-way form.",
            "Automatic database backups kept for 35 days, in UK regions.",
            "Server logs kept for 90 days, and a record of important actions taken in each organisation.",
            "Software dependencies checked for known vulnerabilities, and every change tested automatically before release.",
          ],
        },
      ],
    },
    {
      id: "customer",
      title: "5. The customer's commitments",
      blocks: [
        "The customer confirms it has a lawful basis for the processing, has told the people concerned, and that its instructions comply with data protection law.",
      ],
    },
    {
      id: "general",
      title: "6. General",
      blocks: [
        "These terms last as long as SolvvSpace processes customer data. The liability limits in the terms of use apply to them. If they conflict with anything else in the agreement on data protection, these terms win.",
        `Contact for data protection matters: ${C.email}.`,
      ],
    },
  ],
};
