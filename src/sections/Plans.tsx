import { app, planRows, plans } from "@/lib/content";

function Mark({ on, plan }: { on: boolean; plan: string }) {
  return on ? (
    <svg viewBox="0 0 16 16" className="mx-auto size-4 text-calm" role="img" aria-label={`Included in ${plan}`}>
      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <span className="mx-auto block h-px w-3 bg-edge" role="img" aria-label={`Not in ${plan}`} />
  );
}

/** What each plan includes. Prices are by quote, for the organisation's size. */
export function Plans() {
  return (
    <section id="plans" aria-labelledby="plans-title" className="px-[var(--gutter)] py-[var(--section-y)]">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="plans-title" className="h-section max-w-[18ch]">
          Three plans. Each one includes everything before it.
        </h2>
        <p className="lede mt-5">Priced for the size of your organisation, by quote. You pay by invoice and bank transfer; nothing renews automatically.</p>

        <div className="tile mt-12" style={{ "--fade": "2rem" } as React.CSSProperties}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-[14px]">
              <caption className="sr-only">What each plan includes</caption>
              <thead>
                <tr className="bg-ink text-white">
                  <th scope="col" className="px-4 py-3 text-left font-medium">
                    Included
                  </th>
                  {plans.map((p) => (
                    <th key={p.key} scope="col" className="w-[17%] px-3 py-3 text-center font-medium">
                      {p.name}
                      <span className="block text-[12px] font-normal text-on-ink-muted">{p.who}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              {planRows.map((g) => (
                <tbody key={g.group}>
                  <tr>
                    <th scope="colgroup" colSpan={4} className="bg-page px-4 pb-2 pt-5 text-left text-[13px] font-medium text-muted">
                      {g.group}
                    </th>
                  </tr>
                  {g.rows.map((r) => (
                    <tr key={r.label} className="border-b border-rule">
                      <th scope="row" className="px-4 py-3 text-left font-normal">
                        {r.label}
                      </th>
                      {plans.map((p) => (
                        <td key={p.key} className="px-3 py-3">
                          <Mark on={r.on.includes(p.key)} plan={p.name} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
              <tbody>
                <tr>
                  <td className="px-4 pb-12 pt-6" />
                  {plans.map((p) => (
                    <td key={p.key} className="px-3 pb-12 pt-6 text-center">
                      <a href={`${app.quote}?plan=${p.key}`} className="btn btn-line !min-h-10 !px-3 !text-[14px]">
                        Quote for {p.name}
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
