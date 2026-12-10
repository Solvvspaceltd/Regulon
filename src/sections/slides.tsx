import type { ReactNode } from "react";
import { OrdanavMark } from "@/components/Logo";
import { report } from "@/lib/content";

/**
 * The hero slides. Each is a capability, the frameworks it is aligned with,
 * and the platform screen that delivers it. Screens use an example
 * organisation; the slideshow caption says so.
 */
export type Slide = { key: string; name: string; title: string; frameworks: string[]; visual: ReactNode };

/** A platform window rising from the bottom of the stage, cut off by it. */
function Window({ path, children }: { path: string; children: ReactNode }) {
  return (
    <div className="mx-auto h-[290px] max-w-[980px] overflow-hidden rounded-t-xl border border-b-0 border-[#2c3d48] bg-page text-ink [mask-image:linear-gradient(to_bottom,#000_72%,transparent)] md:h-[300px]">
      <div className="flex items-center gap-3 border-b border-edge bg-surface px-4 py-2.5 text-[12px]">
        <OrdanavMark size={16} />
        <span className="font-medium">Ordanav</span>
        <span className="text-muted">{path}</span>
        <span className="ml-auto hidden text-muted sm:inline">Example organisation</span>
      </div>
      <div className="p-3 text-[12px] leading-[1.45] md:p-4">{children}</div>
    </div>
  );
}

function Panel({ title, aside, className = "", children }: { title: string; aside?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`overflow-hidden rounded-lg border border-edge bg-surface ${className}`}>
      <div className="flex items-center justify-between gap-3 bg-ink px-3 py-1.5 text-[11.5px] font-medium text-white">
        <span>{title}</span>
        {aside && <span className="font-normal text-on-ink-muted">{aside}</span>}
      </div>
      <div className="px-3 py-2">{children}</div>
    </div>
  );
}

function Row({ k, v, tone }: { k: ReactNode; v: ReactNode; tone?: "calm" | "signal" | "alarm" | "muted" }) {
  const c = tone === "calm" ? "text-calm" : tone === "signal" ? "text-signal-deep" : tone === "alarm" ? "text-alarm" : tone === "muted" ? "text-muted" : "";
  return (
    <div className="flex justify-between gap-3 border-b border-rule py-1.5 last:border-0">
      <span>{k}</span>
      <span className={`shrink-0 text-right ${c}`}>{v}</span>
    </div>
  );
}

function Bar({ label, done, of, tone = "calm" }: { label: string; done: number; of: number; tone?: "calm" | "signal" }) {
  return (
    <div className="grid grid-cols-[9rem_minmax(0,1fr)_2rem] items-center gap-2 py-1">
      <span className="truncate text-muted">{label}</span>
      <span className="h-1.5 overflow-hidden rounded-full bg-rule">
        <span className={`block h-full rounded-full ${tone === "calm" ? "bg-calm" : "bg-signal"}`} style={{ width: `${(done / of) * 100}%` }} />
      </span>
      <span className="text-right tabular-nums">
        {done}/{of}
      </span>
    </div>
  );
}

export const SLIDES: Slide[] = [
  {
    key: "board",
    name: "Security management reporting",
    title: "Quarterly security management reporting.",
    frameworks: ["CISM-aligned", "ISO/IEC 27001 clause 9"],
    visual: (
      <Window path="Governance / Security management report">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <Panel title="Security management report" aside={report.period}>
            <p className="py-1 font-display text-[17px] font-extrabold tracking-[-0.02em]">Improving. Two decisions required.</p>
            <Row k="IT controls audit" v="Attention required" tone="signal" />
            <Row k="Security awareness" v="On track" tone="calm" />
            <Row k="Phishing defence" v="On track" tone="calm" />
            <Row k="Risk" v="Decision required" tone="alarm" />
            <Row k="Incidents and continuity" v="On track" tone="calm" />
          </Panel>
          <Panel title="Key indicators" className="hidden md:block">
            {report.rows.slice(0, 6).map((r) => (
              <Row key={r.label} k={r.label} v={r.value} tone={r.tone === "signal" ? "signal" : undefined} />
            ))}
          </Panel>
        </div>
      </Window>
    ),
  },
  {
    key: "audit",
    name: "IT controls audit",
    title: "Evidence-based IT general controls assessment.",
    frameworks: ["Cyber Essentials", "ISO/IEC 27001 Annex A"],
    visual: (
      <Window path="Audit / IT General Controls">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <Panel title="Control areas" aside="31 of 38 met">
            <Bar label="User access management" done={6} of={7} />
            <Bar label="Change management" done={3} of={3} />
            <Bar label="Network security" done={5} of={6} />
            <Bar label="Endpoint security" done={2} of={4} tone="signal" />
            <Bar label="Backups and recovery" done={4} of={4} />
          </Panel>
          <Panel title="D4. Administrator privileges" aside="Reviewed" className="hidden md:block">
            <p className="py-1 font-medium">Are administrator privileges restricted to authorised personnel?</p>
            <p className="text-muted">Yes. Separate administrator accounts; access reviewed quarterly.</p>
            <p className="mt-2 inline-flex rounded border border-edge px-2 py-0.5 text-[11px]">Privileged access procedure.pdf</p>
            <p className="mt-2 border-t border-rule pt-2 text-signal-deep">SolvvSpace: two shared accounts hold administrator rights. Remediation raised.</p>
          </Panel>
        </div>
      </Window>
    ),
  },
  {
    key: "training",
    name: "Security awareness",
    title: "Progressive training with annual certification.",
    frameworks: ["ISO/IEC 27001 A.6.3", "UK GDPR"],
    visual: (
      <Window path="Training">
        <div className="grid gap-3 md:grid-cols-2">
          <Panel title="Certification path">
            <Row k="Foundation" v="Certified to Dec 2027" tone="calm" />
            <Row k="Practitioner" v="5 of 8 courses" tone="muted" />
            <Row k="Advanced" v="Requires Practitioner" tone="muted" />
            <p className="mt-2 text-[11px] font-medium text-muted">Role-based tracks</p>
            <p className="mt-1 flex flex-wrap gap-1">
              {["Finance and payments", "HR and recruitment", "Executives", "IT administrators", "Developers"].map((t) => (
                <span key={t} className="rounded border border-edge px-1.5 py-0.5 text-[11px]">
                  {t}
                </span>
              ))}
            </p>
          </Panel>
          <Panel title="Team compliance" aside="Finance" className="hidden md:block">
            <Row k="Fatmata Sesay" v="Certified" tone="calm" />
            <Row k="Ibrahim Kamara" v="Due 24 Dec" tone="signal" />
            <Row k="Mariama Bangura" v="Certified" tone="calm" />
            <Row k="Daniel Okafor" v="Overdue" tone="alarm" />
          </Panel>
        </div>
      </Window>
    ),
  },
  {
    key: "phishing",
    name: "Phishing defence",
    title: "Outlook security add-in and phishing simulation.",
    frameworks: ["NCSC guidance", "Simulation from 2027"],
    visual: (
      <Window path="Outlook / Ordanav add-in">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="rounded-lg border border-edge bg-surface px-3 py-2">
            <p className="text-muted">From: Akin Builders Accounts &lt;accounts@akinbuilders-ltd.example&gt;</p>
            <p className="mt-1 font-medium">Invoice 2291: updated remittance details</p>
            <p className="mt-2 text-body">Please note our bank has changed following an audit. Use the new details for this and all future payments. We are unable to take calls this week.</p>
          </div>
          <Panel title="Ordanav" aside="Analysis complete">
            <p className="rounded bg-alarm-wash px-2 py-1 font-medium text-alarm-ink">Likely phishing</p>
            <Row k="Sender domain" v="Lookalike" tone="alarm" />
            <Row k="Payment change request" v="High risk" tone="alarm" />
            <Row k="Verification discouraged" v="Present" tone="signal" />
            <p className="mt-1 text-muted">Reported to administrators. Finance notified.</p>
          </Panel>
        </div>
      </Window>
    ),
  },
  {
    key: "incidents",
    name: "Incident response",
    title: "Incident response with the 72-hour ICO deadline built in.",
    frameworks: ["UK GDPR Article 33", "NCSC guidance"],
    visual: (
      <Window path="Incidents / INC-0042">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <Panel title="ICO notification window">
            <p className="py-1 font-display text-[26px] font-extrabold tabular-nums tracking-[-0.02em]">41:12:07</p>
            <span className="block h-1.5 overflow-hidden rounded-full bg-rule">
              <span className="block h-full w-[43%] rounded-full bg-alarm" />
            </span>
            <p className="mt-1.5 text-muted">Remaining of 72 hours from awareness</p>
          </Panel>
          <Panel title="Playbook: account compromise" aside="Step 4 of 9" className="hidden md:block">
            <Row k="Reset credentials and revoke sessions" v="Complete" tone="calm" />
            <Row k="Remove forwarding rules and MFA methods" v="Complete" tone="calm" />
            <Row k="Establish data accessed" v="Complete" tone="calm" />
            <Row k="Assess personal data involvement" v="In progress" tone="signal" />
          </Panel>
        </div>
      </Window>
    ),
  },
  {
    key: "risk",
    name: "Risk and continuity",
    title: "Risk appetite, business impact and continuity planning.",
    frameworks: ["CISM-aligned", "ISO/IEC 27001 clause 6.1"],
    visual: (
      <Window path="Risk / Register">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <Panel title="Risk register" aside="Appetite: low (finance)">
            <Row k="Supplier payment fraud" v="20 · Above appetite" tone="alarm" />
            <Row k="Unsupported finance server" v="16 · Above appetite" tone="alarm" />
            <Row k="Device loss while travelling" v="9 · Within appetite" tone="muted" />
            <Row k="Payroll system outage" v="8 · Within appetite" tone="muted" />
          </Panel>
          <Panel title="Recovery objectives" className="hidden md:block">
            <Row k="Payroll" v="24 hours" />
            <Row k="Finance system" v="48 hours" />
            <Row k="Donor database" v="3 days" />
            <Row k="Last exercise" v="3 October" tone="muted" />
          </Panel>
        </div>
      </Window>
    ),
  },
];
