"use client";

import { useEffect, useState } from "react";
import { features } from "@/lib/content";
import { SpotEmail } from "./SpotEmail";

type Key = keyof typeof features;
const ORDER: Key[] = ["audit", "training", "phishing", "governance", "incidents", "risk"];

/**
 * The platform, one feature at a time. On wide screens a contents list
 * stays beside the features and follows the reader; each feature carries
 * the same navy name band as its tile in the hero.
 */
export function Platform() {
  const [active, setActive] = useState<Key>("audit");

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id.replace("f-", "") as Key);
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    ORDER.forEach((k) => {
      const el = document.getElementById(`f-${k}`);
      if (el) seen.observe(el);
    });
    return () => seen.disconnect();
  }, []);

  return (
    <section id="platform" aria-labelledby="platform-title" className="px-[var(--gutter)] py-[var(--section-y)]">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="platform-title" className="h-section">
          Platform
        </h2>
        <p className="lede mt-4">Six integrated capabilities on a single record of your organisation&apos;s security position.</p>

        <div className="mt-14 grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="Platform contents" className="hidden lg:block">
            <ol className="sticky top-[calc(var(--header-h)+2rem)] grid gap-1">
              {ORDER.map((k) => (
                <li key={k}>
                  <a
                    href={`#f-${k}`}
                    aria-current={active === k ? "true" : undefined}
                    className={`block rounded-lg px-3 py-2 text-[15px] transition-colors ${active === k ? "bg-ink text-white" : "text-body hover:bg-surface"}`}
                  >
                    {features[k].name}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid gap-20 md:gap-28">
            {ORDER.map((k) => (
              <Feature key={k} id={k} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature({ id }: { id: Key }) {
  const f = features[id];
  return (
    <article id={`f-${id}`} aria-labelledby={`f-${id}-title`} className="scroll-mt-[calc(var(--header-h)+2rem)]">
      <div className="flex flex-wrap items-center gap-2">
        <p className="rounded-md bg-ink px-2.5 py-1 text-[13px] font-medium text-white">{f.name}</p>
        {f.frameworks.map((fw) => (
          <p key={fw} className="rounded-md border border-edge px-2.5 py-1 text-[12px] text-body">
            {fw}
          </p>
        ))}
      </div>
      <h3 id={`f-${id}-title`} className="mt-4 max-w-[26ch] font-display text-[clamp(1.5rem,2.4vw,2.125rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
        {f.title}
      </h3>
      <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] xl:gap-10">
        <div>
          <p className="text-[16px] leading-relaxed text-body">{f.body}</p>
          <ul className="mt-5 grid gap-2.5 text-[15px]">
            {f.points.map((p) => (
              <li key={p} className="flex gap-3">
                <svg viewBox="0 0 16 16" className="mt-[3px] size-4 shrink-0 text-calm" aria-hidden="true">
                  <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
          {"soon" in f && (
            <p className="mt-5 flex gap-3 text-[15px] text-muted">
              <svg viewBox="0 0 16 16" className="mt-[3px] size-4 shrink-0" aria-hidden="true">
                <circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 4.8V8l2.2 1.4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              {f.soon}
            </p>
          )}
        </div>
        <div>{VISUAL[id]}</div>
      </div>
    </article>
  );
}

const VISUAL: Record<Key, React.ReactNode> = {
  audit: (
    <article className="tile" aria-label="Example audit section">
      <div className="tile-band">
        <span>Section D: User access management</span>
        <span className="text-[12px] font-normal text-on-ink-muted">6 of 7 met</span>
      </div>
      <div className="tile-body grid gap-3">
        <div>
          <p className="font-medium">Do you enforce unique user IDs and strong passwords?</p>
          <p className="mt-1 text-muted">Yes. Every account is named; MFA on all Microsoft 365 accounts.</p>
          <p className="mt-2 inline-flex items-center gap-2 rounded-md border border-edge px-2 py-1 text-[12px]">
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
              <path d="M4 1.5h5l3 3v10H4z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
            </svg>
            Access control policy.pdf
          </p>
        </div>
        <div className="border-t border-rule pt-3">
          <p className="font-medium">Are admin privileges limited to authorised people?</p>
          <p className="mt-1 text-signal-deep">SolvvSpace review: two shared accounts hold admin rights. Action raised.</p>
        </div>
      </div>
    </article>
  ),
  training: (
    <article className="tile" aria-label="Example training path">
      <div className="tile-band">
        <span>Your training</span>
        <span className="text-[12px] font-normal text-on-ink-muted">Yearly certificates</span>
      </div>
      <div className="tile-body">
        <ol className="grid gap-0">
          {[
            ["Foundation", "8 courses and a checkpoint", "Certified until Dec 2027", "text-calm"],
            ["Practitioner", "8 courses and a checkpoint", "5 of 8 courses", "text-muted"],
            ["Advanced", "4 courses and a checkpoint", "Opens after Practitioner", "text-muted"],
          ].map(([t, d, s, c]) => (
            <li key={t} className="row items-center">
              <span>
                <span className="font-medium">{t}</span>
                <span className="block text-[12px] text-muted">{d}</span>
              </span>
              <span className={`text-right ${c}`}>{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[12px] font-medium text-muted">Role tracks</p>
        <p className="mt-1.5 flex flex-wrap gap-1.5">
          {["Finance and payments", "HR and recruitment", "Leaders and executives", "IT administrators", "Developers"].map((t) => (
            <span key={t} className="rounded-md border border-edge px-2 py-0.5 text-[12px]">
              {t}
            </span>
          ))}
        </p>
      </div>
    </article>
  ),
  phishing: <SpotEmail />,
  governance: (
    <article className="tile" aria-label="Example policy register">
      <div className="tile-band">Policies</div>
      <div className="tile-body">
        {[
          ["Information security policy", "Director of operations", "Approved, review Oct 2027", "text-muted"],
          ["Acceptable use policy", "Head of IT", "Review due this month", "text-signal-deep"],
          ["Data protection policy", "Data protection lead", "Approved, review Mar 2027", "text-muted"],
          ["Bring your own device", "Head of IT", "Draft", "text-muted"],
        ].map(([p, o, s, c]) => (
          <div key={p} className="row">
            <span>
              {p}
              <span className="block text-[12px] text-muted">{o}</span>
            </span>
            <span className={`text-right ${c}`}>{s}</span>
          </div>
        ))}
      </div>
    </article>
  ),
  incidents: (
    <article className="tile" aria-label="Example incident playbook">
      <div className="tile-band">
        <span>Mailbox compromise</span>
        <span className="text-[12px] font-normal text-on-ink-muted">41 h left to tell the ICO</span>
      </div>
      <div className="tile-body">
        <ol className="grid gap-0">
          {[
            ["Reset the password and sign out every session", true],
            ["Remove forwarding rules and new MFA methods", true],
            ["Find out what was sent and read", true],
            ["Decide whether personal data was involved", false],
            ["Tell the people affected, and the ICO if required", false],
          ].map(([t, d], i) => (
            <li key={String(t)} className="row items-center !justify-start gap-3">
              <span
                className={`grid size-5 shrink-0 place-items-center rounded-full text-[11px] ${d ? "bg-calm text-white" : "border border-edge text-muted"}`}
                aria-label={d ? "Done" : "To do"}
              >
                {d ? (
                  <svg viewBox="0 0 16 16" className="size-3" aria-hidden="true">
                    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <span className={d ? "text-muted line-through decoration-edge" : ""}>{t}</span>
            </li>
          ))}
        </ol>
      </div>
    </article>
  ),
  risk: (
    <article className="tile" aria-label="Example risk register">
      <div className="tile-band">
        <span>Risk register</span>
        <span className="text-[12px] font-normal text-on-ink-muted">Appetite: low for finance</span>
      </div>
      <div className="tile-body">
        {[
          ["Supplier payment fraud", "20", "Above appetite", "text-alarm"],
          ["Unsupported finance server", "16", "Above appetite", "text-alarm"],
          ["Laptop lost while travelling", "9", "Within appetite", "text-muted"],
          ["Payroll system outage", "8", "Recover within 24 h", "text-muted"],
        ].map(([r, n, s, c]) => (
          <div key={r} className="row items-center">
            <span>{r}</span>
            <span className="flex items-center gap-3">
              <span className={`text-right text-[12px] ${c}`}>{s}</span>
              <span className="w-7 rounded bg-page py-0.5 text-center text-[12px] tabular-nums">{n}</span>
            </span>
          </div>
        ))}
      </div>
    </article>
  ),
};
