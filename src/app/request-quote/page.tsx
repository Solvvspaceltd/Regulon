import type { Metadata } from "next";
import Link from "next/link";
import { ActionForm } from "@/components/ActionForm";
import { AuthFrame } from "@/components/AuthFrame";
import { leadForQuote, validQuoteRef } from "@/server/quick-check/service";
import { COUNTRY_LABEL, STAFF_SIZES } from "@/server/quotes/service";
import { submitQuoteRequest } from "./actions";

export const metadata: Metadata = { title: "Request a quote" };

const Aside = () => (
  <>
    <p className="font-display text-3xl font-semibold leading-tight">How getting started works</p>
    <ol className="mt-6 grid gap-4 text-white/80">
      {[
        "Tell us about your organisation.",
        "SolvvSpace sends you a quote and an invoice.",
        "Once it's paid, we set up your organisation and email you a sign-in link.",
      ].map((s, i) => (
        <li key={s} className="flex gap-3">
          <span className="font-mono text-signal">{String(i + 1).padStart(2, "0")}</span>
          {s}
        </li>
      ))}
    </ol>
  </>
);

/** Public. Opened from the website, the sign-in page, or the link in an emailed organisation report. */
export default async function RequestQuote({ searchParams }: PageProps<"/request-quote">) {
  const sp = await searchParams;
  const ref = typeof sp.ref === "string" ? sp.ref.slice(0, 64) : "";
  const t = typeof sp.t === "string" ? sp.t.slice(0, 64) : "";
  const lead = ref && t && validQuoteRef(ref, t) ? await leadForQuote(ref) : null;
  // The website's plan table links here with the plan chosen.
  const plan = typeof sp.plan === "string" && ["bronze", "silver", "gold"].includes(sp.plan) ? sp.plan : "unsure";

  return (
    <AuthFrame aside={<Aside />}>
      <h1 className="h1">Request a quote</h1>
      <p className="mt-2 text-ink-soft">Ordanav is set up for each organisation by SolvvSpace. Tell us a little about yours and we&apos;ll send a quote.</p>
      {lead && (
        <p className="notice notice-info mt-6">
          Your Organisational Information Security Assessment ({lead.report.score} out of 100, {lead.report.band.label.toLowerCase()}) will be attached,
          so we can tailor the quote.
        </p>
      )}
      <ActionForm action={submitQuoteRequest} submit="Send request" pendingLabel="Sending" className="mt-8">
        <input type="hidden" name="ref" value={lead ? ref : ""} />
        <input type="hidden" name="t" value={lead ? t : ""} />
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div>
          <label htmlFor="orgName" className="label">
            Organisation
          </label>
          <input id="orgName" name="orgName" className="field" required minLength={2} maxLength={120} autoComplete="organization" defaultValue={lead?.orgName ?? ""} />
        </div>
        <div>
          <label htmlFor="contactName" className="label">
            Your name
          </label>
          <input id="contactName" name="contactName" className="field" required maxLength={120} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="email" className="label">
            Work email
          </label>
          <input id="email" name="email" type="email" className="field" required maxLength={254} autoComplete="email" defaultValue={lead?.email ?? ""} />
          <p className="hint mt-1">This becomes the owner&apos;s sign-in once the account is set up.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="country" className="label">
              Based in
            </label>
            <select id="country" name="country" className="field" required defaultValue="">
              <option value="" disabled>
                Choose
              </option>
              {Object.entries(COUNTRY_LABEL).map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="staffCount" className="label">
              People
            </label>
            <select id="staffCount" name="staffCount" className="field" required defaultValue="">
              <option value="" disabled>
                Choose
              </option>
              {STAFF_SIZES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="planInterest" className="label">
            Plan you&apos;re interested in
          </label>
          <select id="planInterest" name="planInterest" className="field" defaultValue={plan}>
            <option value="unsure">Not sure yet</option>
            <option value="bronze">Bronze</option>
            <option value="silver">Silver</option>
            <option value="gold">Gold</option>
          </select>
        </div>
        <div>
          <label htmlFor="message" className="label">
            Anything we should know <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea id="message" name="message" className="field min-h-24" maxLength={2000} />
        </div>
        <p className="hint">
          We use these details to prepare and send your quote, and keep them in the United Kingdom. See the{" "}
          <Link href="/legal/privacy" className="link">
            privacy notice
          </Link>
          .
        </p>
      </ActionForm>
      <p className="mt-8 text-sm text-ink-soft">
        Already have an account?{" "}
        <Link href="/sign-in" className="link">
          Sign in
        </Link>
      </p>
    </AuthFrame>
  );
}
