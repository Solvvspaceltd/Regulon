"use client";

import { useEffect, useState } from "react";
import { app, report } from "@/lib/content";

/**
 * The opening: every part of the platform as a working tile, around the
 * board report they all feed. The name of the platform and the two actions
 * come after, once the visitor has seen what it does.
 *
 * One moment of motion: the audit bars fill and the ICO clock counts down.
 * Reduced-motion visitors get the finished state (see globals.css).
 */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="px-[var(--gutter)] pb-[var(--section-y)] pt-5 md:pt-8">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
          <AuditTile />
          <ReportTile />
          <TrainingTile />
          <PhishingTile />
          <GovernanceTile />
          <IncidentTile />
          <RiskTile />
          <ContinuityTile />
        </div>
        <p className="mt-2 text-[12px] text-muted">Figures are from an example organisation.</p>

        <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <h1 id="hero-title" className="max-w-[22ch] font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1] tracking-[-0.04em]">
              Security awareness, governance and management platform
            </h1>
            <p className="lede mt-5">
              Everything above, in one place, for your whole organisation. Reviewed with you by SolvvSpace, and reported to your board on one page.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={app.quote} className="btn btn-ink">
              Request a quote
            </a>
            <a href="#check" className="btn btn-line">
              Check your readiness
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Bar({ label, done, of, tone = "calm", delay }: { label: string; done: number; of: number; tone?: "calm" | "signal"; delay: number }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)_2.25rem] items-center gap-2">
      <span className="text-muted">{label}</span>
      <span className="h-1.5 overflow-hidden rounded-full bg-rule" role="img" aria-label={`${done} of ${of}`}>
        <span
          className={`bar-fill block h-full rounded-full ${tone === "calm" ? "bg-calm" : "bg-signal"}`}
          style={{ width: `${(done / of) * 100}%`, animationDelay: `${delay}ms` }}
        />
      </span>
      <span className="text-right tabular-nums">
        {done}/{of}
      </span>
    </div>
  );
}

function AuditTile() {
  return (
    <article className="tile lg:col-span-4" aria-label="IT audit controls">
      <h2 className="tile-band">IT audit controls</h2>
      <div className="tile-body grid content-start gap-2">
        <Bar label="User access" done={6} of={7} delay={100} />
        <Bar label="Backups" done={4} of={4} delay={200} />
        <Bar label="Patching" done={2} of={4} tone="signal" delay={300} />
        <Bar label="Incidents" done={3} of={4} delay={400} />
      </div>
    </article>
  );
}

function ReportTile() {
  return (
    <article className="tile tile-dark order-first sm:col-span-2 lg:order-none lg:col-span-4 lg:row-span-2" style={{ "--fade": "2rem" } as React.CSSProperties} aria-label="Board report example">
      <h2 className="tile-band">
        <span>Where we stand</span>
        <span className="text-[12px] font-normal text-on-ink-muted">Example</span>
      </h2>
      <div className="tile-body">
        <p className="font-display text-[22px] font-bold tracking-[-0.02em]">{report.title}</p>
        <p className="mb-3 text-[12px] text-on-ink-muted">{report.period}</p>
        <dl>
          {report.rows.map((r) => (
            <div key={r.label} className="row">
              <dt className="text-on-ink">{r.label}</dt>
              <dd className={`tabular-nums ${r.tone === "signal" ? "text-signal" : ""}`}>{r.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

function TrainingTile() {
  return (
    <article className="tile lg:col-span-4" aria-label="Security awareness training">
      <h2 className="tile-band">Security awareness training</h2>
      <div className="tile-body">
        <div className="row">
          <span>Foundation</span>
          <span className="text-calm">Certified</span>
        </div>
        <div className="row">
          <span>Practitioner</span>
          <span className="text-muted">5 of 8 courses</span>
        </div>
        <div className="row">
          <span>Finance and payments track</span>
          <span className="text-signal-deep">Due 24 Dec</span>
        </div>
      </div>
    </article>
  );
}

function PhishingTile() {
  return (
    <article className="tile lg:col-span-4" aria-label="Phishing reports">
      <h2 className="tile-band">
        <span>Phishing reports</span>
        <span className="text-[12px] font-normal text-on-ink-muted">Outlook</span>
      </h2>
      <div className="tile-body">
        <p className="truncate text-muted">accounts@akinbuilders-ltd.example</p>
        <p className="font-medium">Invoice 2291: updated remittance details</p>
        <p className="mt-2 inline-block rounded bg-alarm-wash px-2 py-0.5 text-alarm-ink">Likely phishing: 3 warning signs</p>
      </div>
    </article>
  );
}

function GovernanceTile() {
  return (
    <article className="tile hidden sm:flex lg:col-span-4" aria-label="Governance">
      <h2 className="tile-band">Governance</h2>
      <div className="tile-body">
        <div className="row">
          <span>Information security policy</span>
          <span className="text-muted">Approved</span>
        </div>
        <div className="row">
          <span>Acceptable use policy</span>
          <span className="text-signal-deep">Review due</span>
        </div>
        <div className="row">
          <span>Senior information risk owner</span>
          <span className="text-muted">Named</span>
        </div>
      </div>
    </article>
  );
}

/** 72 hours to tell the ICO, counting down from 41 h 12 m left. */
const WINDOW = 72 * 3600;
const START_LEFT = 41 * 3600 + 12 * 60 + 7;

function IncidentTile() {
  const [left, setLeft] = useState(START_LEFT);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setLeft((s) => (s > START_LEFT - 3600 ? s - 1 : START_LEFT)), 1000);
    return () => clearInterval(t);
  }, []);
  const h = Math.floor(left / 3600);
  const m = Math.floor((left % 3600) / 60);
  const s = left % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <article className="tile hidden sm:flex lg:col-span-4" aria-label="Incidents">
      <h2 className="tile-band">Incidents</h2>
      <div className="tile-body">
        <p className="flex items-baseline gap-2">
          <span className="font-display text-[26px] font-bold tabular-nums tracking-[-0.02em]" aria-hidden="true">
            {h}:{pad(m)}:{pad(s)}
          </span>
          <span className="text-muted">left to tell the ICO</span>
          <span className="sr-only">41 hours left to tell the ICO</span>
        </p>
        <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-rule">
          <span className="block h-full rounded-full bg-alarm transition-[width] duration-1000" style={{ width: `${((WINDOW - left) / WINDOW) * 100}%` }} />
        </span>
        <p className="mt-2 text-muted">Playbook: mailbox compromise, step 4 of 9</p>
      </div>
    </article>
  );
}

/** 5 × 3 risk grid: impact across, likelihood down. Two risks sit above appetite. */
const HEAT = [
  ["c", "s", "s", "a", "A"],
  ["c", "c", "s", "X", "a"],
  ["c", "c", "c", "s", "s"],
] as const;
const CELL: Record<string, string> = { c: "bg-calm-wash", s: "bg-signal-wash", a: "bg-alarm-wash", A: "bg-[#f3b4ad]", X: "bg-[#e0786d]" };

function RiskTile() {
  return (
    <article className="tile hidden sm:flex lg:col-span-4" aria-label="Risks">
      <h2 className="tile-band">Risks</h2>
      <div className="tile-body flex items-center gap-4">
        <div className="grid shrink-0 grid-cols-5 gap-[3px]" role="img" aria-label="Risk heat map with two risks above appetite">
          {HEAT.flat().map((c, i) => (
            <span key={i} className={`size-3.5 rounded-[3px] ${CELL[c]}`} />
          ))}
        </div>
        <p className="text-muted">
          14 risks on the register.
          <br />
          <span className="text-ink">2 above appetite.</span>
        </p>
      </div>
    </article>
  );
}

function ContinuityTile() {
  return (
    <article className="tile hidden sm:col-span-2 sm:flex lg:col-span-4" aria-label="Business continuity">
      <h2 className="tile-band">Continuity</h2>
      <div className="tile-body">
        <div className="row">
          <span>Payroll</span>
          <span className="text-muted">Back within 24 hours</span>
        </div>
        <div className="row">
          <span>Donor database</span>
          <span className="text-muted">Back within 3 days</span>
        </div>
        <div className="row">
          <span>Plan last tested</span>
          <span className="text-muted">3 October</span>
        </div>
      </div>
    </article>
  );
}
