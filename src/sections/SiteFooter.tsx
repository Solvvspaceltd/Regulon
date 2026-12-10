import { OrdanavWordmark } from "@/components/Logo";
import { app, company } from "@/lib/content";

/** Closing call to action, then the footer with the legal documents. */
export function SiteFooter() {
  return (
    <>
      <section aria-labelledby="close-title" className="px-[var(--gutter)] py-[var(--section-y)]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 id="close-title" className="h-section max-w-[18ch]">
            Speak to SolvvSpace about Ordanav.
          </h2>
          <div className="flex flex-wrap gap-3">
            <a href={app.quote} className="btn btn-ink">
              Request a quote
            </a>
            <a href="#check" className="btn btn-line">
              Readiness assessment
            </a>
          </div>
        </div>
      </section>
      <footer className="bg-ink px-[var(--gutter)] py-14 text-on-ink">
        <div className="mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="text-white">
            <OrdanavWordmark tone="paper" />
            <p className="mt-4 max-w-[34rem] text-[13px] leading-relaxed text-on-ink-muted">
              ISO/IEC 27001 is a standard of ISO and IEC. Cyber Essentials is a UK government scheme. CISM is a registered trademark of ISACA. Ordanav is aligned with recognised practice and is not certified, accredited or endorsed by these bodies.
            </p>
            <p className="mt-4 max-w-[34rem] text-[14px] leading-relaxed text-on-ink">
              Security awareness, governance and management for organisations. A product of {company.legal}, {company.address}. Company number {company.number}. Registered with the Information Commissioner&apos;s Office, {company.ico}.
            </p>
          </div>
          <nav aria-label="Footer" className="grid content-start gap-2.5 text-[14px]">
            <a href={app.signIn} className="hover:text-white">
              Sign in
            </a>
            <a href={app.quote} className="hover:text-white">
              Request a quote
            </a>
            <a href={app.privacy} className="hover:text-white">
              Privacy notice
            </a>
            <a href={app.terms} className="hover:text-white">
              Terms of use
            </a>
            <a href={app.processing} className="hover:text-white">
              Data processing terms
            </a>
            <a href={`mailto:${company.email}`} className="hover:text-white">
              {company.email}
            </a>
          </nav>
        </div>
        <p className="mx-auto mt-10 max-w-[1240px] border-t border-ink-line pt-6 text-[13px] text-on-ink-muted">
          © {company.year} {company.legal}
        </p>
      </footer>
    </>
  );
}
