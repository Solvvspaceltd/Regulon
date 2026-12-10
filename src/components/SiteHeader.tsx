"use client";

import { useEffect, useRef, useState } from "react";
import { app, navLinks } from "@/lib/content";
import { OrdanavWordmark } from "./Logo";

/** Sticky header. Gains a hairline once the page scrolls; a simple menu on small screens. */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${scrolled || open ? "border-edge bg-page/90 backdrop-blur" : "border-transparent bg-page"}`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-surface focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="px-[var(--gutter)]">
      <div className="mx-auto flex h-[var(--header-h)] max-w-[1240px] items-center justify-between gap-6">
        <a href="#top" aria-label="Ordanav, back to top">
          <OrdanavWordmark />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] text-body md:flex">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href={app.signIn} className="text-[15px] text-body hover:text-ink">
            Sign in
          </a>
          <a href={app.quote} className="btn btn-ink !min-h-10 !px-4 !text-[14px]">
            Request a quote
          </a>
        </div>
        <button
          type="button"
          className="btn btn-line !min-h-10 !px-3 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      </div>
      {open && (
        <div id="mobile-menu" ref={menuRef} className="border-t border-edge px-[var(--gutter)] pb-6 pt-2 md:hidden">
          <nav aria-label="Mobile" className="grid">
            {navLinks.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="border-b border-rule py-3 text-[17px]">
                {l.label}
              </a>
            ))}
            <a href={app.signIn} className="border-b border-rule py-3 text-[17px]">
              Sign in
            </a>
          </nav>
          <a href={app.quote} className="btn btn-ink mt-5 w-full">
            Request a quote
          </a>
        </div>
      )}
    </header>
  );
}
