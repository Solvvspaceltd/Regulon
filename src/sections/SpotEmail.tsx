"use client";

import { useState } from "react";

type Sign = { id: string; text: string; why: string };

const SIGNS: Record<string, Sign> = {
  from: { id: "from", text: "accounts@akinbuilders-ltd.example", why: "The supplier's real address is akinbuilders.example. This one adds '-ltd'." },
  bank: { id: "bank", text: "our bank has changed following an audit", why: "A vague reason for something that should be rare, and always checked by phone." },
  calls: { id: "calls", text: "We can't take calls this week", why: "Heading off the one check that would stop it: calling a number you already have." },
};

/**
 * The same kind of exercise staff do in Ordanav's training, and the same
 * check the Outlook add-in runs: find the warning signs, then see the verdict.
 */
export function SpotEmail() {
  const [found, setFound] = useState<string[]>([]);
  const [last, setLast] = useState<Sign | null>(null);
  const done = found.length === Object.keys(SIGNS).length;

  const pick = (s: Sign) => {
    setFound((f) => (f.includes(s.id) ? f : [...f, s.id]));
    setLast(s);
  };

  return (
    <article className="tile" style={{ "--fade": "2.25rem" } as React.CSSProperties} aria-label="Find the warning signs">
      <div className="tile-band">
        <span>Find the warning signs</span>
        <span className="text-[12px] font-normal text-on-ink-muted" aria-live="polite">
          {found.length} of 3 found
        </span>
      </div>
      <div className="tile-body !text-[14px]">
        <p className="text-muted">
          From <Mark s={SIGNS.from!} on={found.includes("from")} pick={pick} />
        </p>
        <p className="mt-1 font-medium">Invoice 2291: updated remittance details</p>
        <p className="mt-3 leading-relaxed">
          Hi Fatmata, please note <Mark s={SIGNS.bank!} on={found.includes("bank")} pick={pick} />. Use the new details below for invoice 2291 and all future payments. <Mark s={SIGNS.calls!} on={found.includes("calls")} pick={pick} />, as the office is moving, so email is best.
        </p>
        <div className="mt-4 min-h-[4.5rem]" aria-live="polite">
          {done ? (
            <div className="rounded-lg bg-alarm-wash px-3 py-2.5 text-alarm-ink">
              <p className="font-medium">Likely phishing. Don&apos;t change any bank details.</p>
              <p className="mt-0.5 text-[13px]">Call the supplier on the number you already hold. In Ordanav, reporting this alerts your admins, and the Finance team is warned.</p>
            </div>
          ) : last ? (
            <p className="rounded-lg bg-page px-3 py-2.5 text-[13px] text-body">{last.why}</p>
          ) : (
            <p className="text-[13px] text-muted">Select anything that looks wrong.</p>
          )}
        </div>
      </div>
    </article>
  );
}

function Mark({ s, on, pick }: { s: Sign; on: boolean; pick: (s: Sign) => void }) {
  return (
    <button
      type="button"
      onClick={() => pick(s)}
      aria-pressed={on}
      className={`rounded-sm text-left underline decoration-dotted decoration-1 underline-offset-4 transition-colors ${on ? "bg-signal-wash decoration-signal-deep decoration-solid decoration-2" : "decoration-muted hover:bg-page"}`}
    >
      {s.text}
    </button>
  );
}
