import { fullReport, report } from "@/lib/content";

const TONE = {
  calm: { dot: "bg-calm", label: "On track" },
  signal: { dot: "bg-signal", label: "Needs attention" },
  alarm: { dot: "bg-alarm", label: "Decision needed" },
} as const;

/** The board report at full size: the page everything else feeds. */
export function BoardReport() {
  return (
    <section id="report" aria-labelledby="report-title" className="bg-surface px-[var(--gutter)] py-[var(--section-y)]">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="report-title" className="h-section max-w-[18ch]">
          Where you stand, on one page your board can read.
        </h2>
        <p className="lede mt-5">
          The board report is written from your live records: the audit, training, reported emails, risks, incidents and plans. Nobody has to compile it. Print it, or save it as a PDF for trustees, funders and auditors.
        </p>

        <article className="tile tile-dark mt-12" style={{ "--fade": "3.5rem" } as React.CSSProperties} aria-label="Example board report">
          <div className="tile-band">
            <span>
              {report.title}: {report.period}
            </span>
            <span className="text-[12px] font-normal text-on-ink-muted">Example organisation</span>
          </div>
          <div className="tile-body !px-6 !pt-6 md:!px-10 md:!pt-9">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
              <div>
                <p className="font-display text-[clamp(1.5rem,2.6vw,2.125rem)] font-bold leading-tight tracking-[-0.02em]">
                  Improving, with two decisions for the board.
                </p>
                <ol className="mt-8 grid gap-0">
                  {fullReport.sections.map((s) => (
                    <li key={s.area} className="grid gap-2 border-t border-ink-line py-5 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-6">
                      <div>
                        <h3 className="font-medium">{s.area}</h3>
                        <p className="mt-1 flex items-center gap-2 text-[12px] text-on-ink-muted">
                          <span className={`size-2 rounded-full ${TONE[s.tone].dot}`} aria-hidden="true" />
                          {TONE[s.tone].label}
                        </p>
                      </div>
                      <div className="text-[15px] leading-relaxed text-on-ink">
                        <p>{s.status}</p>
                        {s.actions.length > 0 && (
                          <ul className="mt-2 grid gap-1 text-[14px]">
                            {s.actions.map((a) => (
                              <li key={a} className="flex gap-2">
                                <span className="mt-[0.55em] size-1.5 shrink-0 rounded-[2px] bg-signal" aria-hidden="true" />
                                {a}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <aside aria-label="At a glance" className="self-start rounded-[var(--radius-tile)] border border-ink-line p-5">
                <h3 className="text-[13px] font-medium text-signal">At a glance</h3>
                <dl className="mt-3 text-[14px]">
                  {report.rows.map((r) => (
                    <div key={r.label} className="row">
                      <dt className="text-on-ink">{r.label}</dt>
                      <dd className={`shrink-0 tabular-nums ${r.tone === "signal" ? "text-signal" : ""}`}>{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>
          </div>
        </article>

        <ul className="mt-6 grid gap-6 text-[15px] text-body md:grid-cols-3">
          <li>
            <h3 className="font-medium text-ink">Written from live records</h3>
            <p className="mt-1">Every figure comes from what your team has done in Ordanav, so it&apos;s current whenever you open it.</p>
          </li>
          <li>
            <h3 className="font-medium text-ink">Decisions, not dashboards</h3>
            <p className="mt-1">It says what&apos;s on track, what needs attention, and what the board needs to decide.</p>
          </li>
          <li>
            <h3 className="font-medium text-ink">Part of Gold</h3>
            <p className="mt-1">With governance, the risk register, incident response and continuity planning.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
