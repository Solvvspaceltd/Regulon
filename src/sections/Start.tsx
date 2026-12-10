import { startSteps, trust } from "@/lib/content";

/** How it starts (a real sequence, so numbered), and how your data is treated. */
export function Start() {
  return (
    <section id="start" aria-labelledby="start-title" className="bg-surface px-[var(--gutter)] py-[var(--section-y)]">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="start-title" className="h-section max-w-[18ch]">
          From a quote to your first board report.
        </h2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-tile)] border border-edge bg-edge md:grid-cols-2 lg:grid-cols-4">
          {startSteps.map((s, i) => (
            <li key={s.title} className="bg-surface p-6">
              <span className="grid size-8 place-items-center rounded-full bg-ink text-[14px] font-medium text-white" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-4 font-medium">{s.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-body">{s.body}</p>
            </li>
          ))}
        </ol>

        <h2 id="data-title" className="mt-24 font-display text-[clamp(1.5rem,2.4vw,2.125rem)] font-bold tracking-[-0.03em]">
          Your data
        </h2>
        <ul aria-labelledby="data-title" className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {trust.map((t) => (
            <li key={t.title} className="border-t border-edge pt-4">
              <h3 className="font-medium">{t.title}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-body">{t.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
