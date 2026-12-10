import { app, plans, type PlanKey } from "@/lib/content";

const METAL: Record<PlanKey, { bar: string; text: string; tick: string; edge: string }> = {
  bronze: { bar: "from-bronze via-bronze-soft to-bronze", text: "text-bronze-soft", tick: "text-bronze-soft", edge: "border-ink-line" },
  silver: { bar: "from-silver via-silver-soft to-silver", text: "text-silver-soft", tick: "text-silver-soft", edge: "border-ink-line" },
  gold: { bar: "from-gold via-gold-soft to-gold", text: "text-gold-soft", tick: "text-gold-soft", edge: "border-gold/60" },
};

/** Three plans, each including the one before. Priced on application. */
export function Plans() {
  return (
    <section id="plans" aria-labelledby="plans-title" className="bg-ink px-[var(--gutter)] py-[var(--section-y)] text-white">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="plans-title" className="h-section">
          Plans
        </h2>
        <p className="lede mt-4 !text-on-ink">Annual subscription per organisation. Priced on application.</p>

        <ol className="mt-12 grid gap-4 lg:grid-cols-3">
          {plans.map((p) => {
            const m = METAL[p.key];
            return (
              <li key={p.key} className={`flex flex-col overflow-hidden rounded-[var(--radius-tile)] border bg-[#14232d] ${m.edge}`}>
                <span className={`block h-1.5 bg-gradient-to-r ${m.bar}`} aria-hidden="true" />
                <div className="px-7 pb-6 pt-7">
                  <h3 className={`text-[30px] font-extrabold tracking-[-0.03em] ${m.text}`}>{p.name}</h3>
                  <p className="mt-1 text-[15px] text-on-ink">{p.who}</p>
                </div>
                <div className="flex-1 border-t border-ink-line px-7 py-6">
                  <p className="text-[13px] font-semibold text-on-ink-muted">{p.from ? `Everything in ${p.from}, plus` : "Includes"}</p>
                  <ul className="mt-4 grid gap-3 text-[15px]">
                    {p.adds.map((a) => (
                      <li key={a} className="flex gap-3">
                        <svg viewBox="0 0 16 16" className={`mt-[3px] size-4 shrink-0 ${m.tick}`} aria-hidden="true">
                          <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="px-7 pb-7">
                  <a
                    href={`${app.quote}?plan=${p.key}`}
                    className={`btn w-full ${p.key === "gold" ? "btn-signal" : "border border-ink-line text-white hover:bg-ink-2"}`}
                    aria-label={`Request a quote for ${p.name}`}
                  >
                    Request a quote
                  </a>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
