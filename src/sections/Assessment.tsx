"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { app, band } from "@/lib/content";
import { QUESTIONS, fixesFor, scoreOf } from "@/lib/quick-check";

const KIND = "organisation" as const;
const R = 42;
const ARC = Math.round(2 * Math.PI * R * 1000) / 1000;

/**
 * The readiness check: questions about the controls that stop most attacks
 * on small and mid-sized organisations. The score is worked out in the
 * browser from the visitor's own answers. The full report is emailed by the
 * platform only when they ask for it.
 */
export function Assessment() {
  const questions = QUESTIONS[KIND];
  const total = questions.length;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const legendRef = useRef<HTMLLegendElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const name = useId();

  const finished = step >= total;
  const q = questions[Math.min(step, total - 1)]!;
  const chosen = answers[q.id];

  useEffect(() => {
    if (!moved.current) return;
    if (finished) resultRef.current?.focus();
    else legendRef.current?.focus();
  }, [step, finished]);

  const go = (n: number) => {
    moved.current = true;
    setStep(n);
  };
  const restart = () => {
    moved.current = false;
    setAnswers({});
    setStep(0);
  };

  const result = useMemo(() => {
    if (!finished) return null;
    const score = scoreOf(KIND, answers);
    return { score, band: band(score), gaps: fixesFor(KIND, answers).length };
  }, [finished, answers]);

  return (
    <section id="check" aria-labelledby="check-title" className="bg-surface px-[var(--gutter)] py-[var(--section-y)]">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="check-title" className="h-section max-w-[18ch]">
          How ready is your organisation?
        </h2>
        <p className="lede mt-5">
          {total} questions about the controls that stop most attacks on small and mid-sized organisations. About three minutes, and free. Your score appears straight away, worked out in your browser. Nothing is sent unless you ask for the full report.
        </p>

        <article className="tile mt-12 max-w-[52rem]" style={{ "--fade": "2.5rem" } as React.CSSProperties} aria-label="Readiness check">
          <div className="tile-band">
            <span>Readiness check</span>
            <span className="text-[12px] font-normal text-on-ink-muted">{finished ? "Your result" : `Question ${step + 1} of ${total}`}</span>
          </div>
          <div className="tile-body !px-6 !pt-6 md:!px-9 md:!pt-8">
            {!finished ? (
              <div key={q.id}>
                <div className="flex items-center justify-between text-[13px] text-muted">
                  <span>{q.category}</span>
                </div>
                <div
                  className="mt-2 h-1 overflow-hidden rounded-full bg-rule"
                  role="progressbar"
                  aria-label="Readiness check progress"
                  aria-valuemin={0}
                  aria-valuemax={total}
                  aria-valuenow={step}
                >
                  <div className="h-full rounded-full bg-ink transition-[width] duration-500" style={{ width: `${(step / total) * 100}%` }} />
                </div>

                <fieldset className="mt-7">
                  <legend ref={legendRef} tabIndex={-1} className="font-display text-[clamp(1.3rem,2vw,1.65rem)] font-bold leading-[1.2] tracking-[-0.02em] outline-none">
                    {q.prompt}
                  </legend>
                  <div className="mt-5 grid gap-2">
                    {q.options.map((o, i) => {
                      const id = `${name}-${q.id}-${i}`;
                      const on = chosen === i;
                      return (
                        <label
                          key={i}
                          htmlFor={id}
                          className={`flex min-h-13 cursor-pointer items-center gap-4 rounded-[var(--radius-control)] border px-4 py-3 text-[15px] transition-colors ${
                            on ? "border-ink bg-page" : "border-edge hover:bg-page"
                          }`}
                        >
                          <input id={id} type="radio" name={`${name}-${q.id}`} checked={on} onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))} className="peer sr-only" />
                          <span
                            aria-hidden="true"
                            className={`grid size-5 shrink-0 place-items-center rounded-full border-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal-deep ${
                              on ? "border-ink" : "border-edge"
                            }`}
                          >
                            {on ? <span className="size-2.5 rounded-full bg-ink" /> : null}
                          </span>
                          {o.label}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="mt-7 flex items-center justify-between gap-3">
                  <button type="button" onClick={() => go(step - 1)} disabled={step === 0} className="min-h-11 px-1 text-[15px] font-medium text-body hover:text-ink disabled:invisible">
                    Back
                  </button>
                  <button type="button" onClick={() => go(step + 1)} disabled={chosen === undefined} className="btn btn-ink disabled:opacity-40">
                    {step === total - 1 ? "See my score" : "Next"}
                  </button>
                </div>
              </div>
            ) : result ? (
              <div>
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                  <div className="relative size-[140px] shrink-0" role="img" aria-label={`Indicative score ${result.score} out of 100`}>
                    <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
                      <circle cx="50" cy="50" r={R} fill="none" stroke="var(--color-rule)" strokeWidth="8" />
                      <circle
                        cx="50"
                        cy="50"
                        r={R}
                        fill="none"
                        stroke="var(--color-signal)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={ARC}
                        strokeDashoffset={Math.round(ARC * (1 - result.score / 100) * 1000) / 1000}
                      />
                    </svg>
                    <p className="absolute inset-0 flex flex-col items-center justify-center" aria-hidden="true">
                      <span className="font-display text-[44px] font-bold leading-none tracking-[-0.04em]">{result.score}</span>
                      <span className="mt-1 text-[12px] text-muted">out of 100</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-signal-deep">Your indicative score</p>
                    <h3 ref={resultRef} tabIndex={-1} className="mt-1 font-display text-[28px] font-bold tracking-[-0.025em] outline-none">
                      {result.band.label}
                    </h3>
                    <p className="mt-2 max-w-[28rem] text-[15px] leading-relaxed text-body">
                      {result.gaps
                        ? `We found ${result.gaps} ${result.gaps === 1 ? "gap" : "gaps"}. The full report shows your score in each area and every fix, most important first.`
                        : "No gaps in what we asked about. The full report confirms each area."}
                    </p>
                  </div>
                </div>

                <FullReport answers={answers} />

                <button type="button" onClick={restart} className="mt-6 min-h-11 text-[15px] font-medium text-body hover:text-ink hover:underline">
                  Start again
                </button>
              </div>
            ) : null}
          </div>
        </article>
      </div>
    </section>
  );
}

type SendState = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; to: string } | { kind: "error"; message: string };

/** The full report: the platform re-scores the answers and emails it, with a link to request a quote. */
function FullReport({ answers }: { answers: Record<string, number> }) {
  const [state, setState] = useState<SendState>({ kind: "idle" });
  const id = useId();

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    setState({ kind: "sending" });
    try {
      const res = await fetch(`${app.url}/api/quick-check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: KIND, email, orgName: String(form.get("orgName") ?? "").trim(), answers, website: String(form.get("website") ?? "") }),
      });
      if (res.ok) return setState({ kind: "sent", to: email });
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      setState({ kind: "error", message: body?.error ?? "We couldn't send your report just now. Try again in a few minutes." });
    } catch {
      setState({ kind: "error", message: "We couldn't reach Ordanav. Check your connection and try again." });
    }
  }

  const field = "min-h-12 w-full rounded-[var(--radius-control)] border border-edge bg-surface px-4 text-[15px] text-ink placeholder:text-muted focus:border-ink focus:outline-none";

  return (
    <div className="mt-8 border-t border-rule pt-7">
      <h4 className="font-display text-[21px] font-bold tracking-[-0.02em]">Get the full report by email</h4>
      <p className="mt-1.5 text-[15px] leading-relaxed text-body">Your score by area and every fix, with a link to request a quote with your answers attached.</p>
      {state.kind === "sent" ? (
        <p role="status" className="mt-5 rounded-[var(--radius-control)] bg-calm-wash p-4 text-[15px] leading-relaxed">
          Your report is on its way to <strong className="font-medium">{state.to}</strong>. It can take a minute or two; check your junk folder if you don&apos;t see it.
        </p>
      ) : (
        <form onSubmit={send} className="relative mt-5 grid gap-4">
          <div>
            <label htmlFor={`${id}-org`} className="block text-[14px] font-medium">
              Organisation
            </label>
            <input id={`${id}-org`} name="orgName" required maxLength={120} autoComplete="organization" className={`mt-2 ${field}`} />
          </div>
          <div>
            <label htmlFor={`${id}-email`} className="block text-[14px] font-medium">
              Work email
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input id={`${id}-email`} name="email" type="email" required autoComplete="email" maxLength={254} placeholder="you@organisation.org" className={`min-w-0 flex-1 ${field}`} />
              <button type="submit" disabled={state.kind === "sending"} className="btn btn-ink disabled:opacity-50">
                {state.kind === "sending" ? "Sending" : "Email my report"}
              </button>
            </div>
          </div>
          {/* Left empty by people; bots fill it in. */}
          <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
            <label>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          {state.kind === "error" ? (
            <p role="alert" className="text-[14px] font-medium text-alarm">
              {state.message}
            </p>
          ) : null}
          <p className="text-[13px] leading-relaxed text-muted">
            We use your email to send this report. Your answers and email are kept in the UK for up to 12 months, or longer if you go on to request a quote. See the{" "}
            <a href={app.privacy} className="link hover:text-ink">
              privacy notice
            </a>
            .
          </p>
        </form>
      )}
    </div>
  );
}
