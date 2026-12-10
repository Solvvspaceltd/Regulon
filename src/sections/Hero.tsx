"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { app } from "@/lib/content";
import { SLIDES } from "./slides";

const DURATION = 5000;

/**
 * The opening: a slideshow of the platform, one capability per slide,
 * advancing every five seconds.
 *
 * Accessibility: autoplay pauses while the pointer or keyboard focus is in
 * the slideshow, when the tab is hidden, and for anyone who prefers reduced
 * motion; a pause button is always available (WCAG 2.2.2). The chapter
 * buttons below the stage are the slide picker, and arrow keys move
 * between them.
 */
export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const started = useRef(0);
  const carried = useRef(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const running = !paused && !held && !reduced;

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    const vis = () => setHeld(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => {
      mq.removeEventListener("change", on);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  const go = useCallback((n: number) => {
    setIndex((n + SLIDES.length) % SLIDES.length);
    carried.current = 0;
    setElapsed(0);
  }, []);

  // One animation frame loop drives both the progress bar and the advance.
  useEffect(() => {
    if (!running) return;
    started.current = performance.now() - carried.current;
    let raf = 0;
    const tick = (t: number) => {
      const e = t - started.current;
      if (e >= DURATION) {
        go(index + 1);
        return;
      }
      carried.current = e;
      setElapsed(e);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, index, go]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const to = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? SLIDES.length - 1 : null;
    if (to === null) return;
    e.preventDefault();
    const n = (to + SLIDES.length) % SLIDES.length;
    go(n);
    tabs.current[n]?.focus();
  };

  return (
    <section id="top" aria-labelledby="hero-title" className="px-[var(--gutter)] pb-16 pt-5 md:pb-20 md:pt-8">
      <div className="mx-auto max-w-[1240px]">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Ordanav platform"
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(document.hidden)}
          onFocus={() => setHeld(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
        >
          <div className="relative overflow-hidden rounded-[1.25rem] bg-ink text-white">
            <div className="grid [&>*]:col-start-1 [&>*]:row-start-1">
              {SLIDES.map((s, i) => (
                <div
                  key={s.key}
                  id={`slide-${s.key}`}
                  role="tabpanel"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${SLIDES.length}: ${s.name}`}
                  aria-hidden={i !== index}
                  inert={i !== index}
                  className={`grid grid-rows-[auto_minmax(0,1fr)] transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
                >
                  <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 px-6 pt-7 md:px-12 md:pt-11">
                    <div className="max-w-[40rem]">
                      <p className="text-[13px] font-medium text-signal">{s.name}</p>
                      <h2 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">{s.title}</h2>
                    </div>
                    <ul className="flex flex-wrap gap-2" aria-label="Aligned with">
                      {s.frameworks.map((f) => (
                        <li key={f} className="rounded-md border border-ink-line px-2.5 py-1 text-[12px] text-on-ink">
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div
                    className={`mt-8 px-6 transition-transform duration-[900ms] ease-[var(--ease-out-expo)] md:mt-10 md:px-12 ${i === index ? "translate-y-0" : "translate-y-6"}`}
                  >
                    {s.visual}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-stretch gap-3">
            <div role="tablist" aria-label="Choose a slide" className="grid flex-1 grid-cols-3 gap-x-3 gap-y-2 md:grid-cols-6">
              {SLIDES.map((s, i) => {
                const on = i === index;
                return (
                  <button
                    key={s.key}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls={`slide-${s.key}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => go(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className="group pt-2 text-left"
                  >
                    <span className="block h-[3px] overflow-hidden rounded-full bg-edge">
                      <span
                        className="block h-full rounded-full bg-ink"
                        style={{ width: on ? (reduced ? "100%" : `${(elapsed / DURATION) * 100}%`) : i < index ? "100%" : "0%" }}
                      />
                    </span>
                    <span className={`mt-2 block text-[13px] leading-snug ${on ? "font-medium text-ink" : "text-muted group-hover:text-ink"}`}>{s.name}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused || reduced ? "Play slideshow" : "Pause slideshow"}
              className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-edge text-ink hover:bg-surface"
            >
              {paused || reduced ? (
                <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
                  <path d="M5 3.5v9l7-4.5z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
                  <path d="M5 3.5v9M11 3.5v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="mt-14 grid gap-8 md:mt-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <h1 id="hero-title" className="max-w-[22ch] font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-extrabold leading-[1] tracking-[-0.04em]">
              Security awareness, governance and management platform
            </h1>
            <p className="lede mt-5">IT controls audit, security awareness training, phishing defence, governance, incident response and business continuity, delivered and reviewed by SolvvSpace.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={app.quote} className="btn btn-ink">
              Request a quote
            </a>
            <a href="#check" className="btn btn-line">
              Readiness assessment
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
