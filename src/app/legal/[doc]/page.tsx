import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import { Wordmark } from "@/components/Wordmark";
import { POLICY_VERSIONS } from "@/server/policy";
import { COMPANY } from "../company";
import { PRIVACY, PROCESSING, TERMS, type Block, type LegalDoc } from "../documents";

const DOCS: Record<string, { doc: LegalDoc; version: string }> = {
  privacy: { doc: PRIVACY, version: POLICY_VERSIONS.privacy },
  terms: { doc: TERMS, version: POLICY_VERSIONS.terms },
  // Part of the terms: a change here bumps the terms version.
  processing: { doc: PROCESSING, version: POLICY_VERSIONS.terms },
};

const OTHERS = [
  { key: "privacy", title: "Privacy notice" },
  { key: "terms", title: "Terms of use" },
  { key: "processing", title: "Data processing terms" },
];

export async function generateMetadata({ params }: PageProps<"/legal/[doc]">): Promise<Metadata> {
  const { doc } = await params;
  return { title: DOCS[doc]?.doc.title ?? "Not found" };
}

/** "2026-12" as "December 2026". */
function versionDate(v: string) {
  const [y, m] = v.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(y!, m! - 1, 1)));
}

/** Makes email addresses, https:// links and /legal/ paths in text into links. */
function linked(text: string): ReactNode {
  const parts = text.split(/(\S+@\S+\.\w+|https:\/\/\S+[^\s.,)]|\/legal\/\w+)/g);
  return parts.map((p, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{p}</Fragment>;
    const href = p.includes("@") ? `mailto:${p}` : p;
    return p.startsWith("/") ? (
      <Link key={i} href={href} className="link">
        {p}
      </Link>
    ) : (
      <a key={i} href={href} className="link" rel={p.startsWith("https") ? "noreferrer" : undefined}>
        {p}
      </a>
    );
  });
}

function BlockView({ b }: { b: Block }) {
  if (typeof b === "string") return <p className="mt-4 text-ink-soft">{linked(b)}</p>;
  if ("list" in b)
    return (
      <ul className="mt-4 grid list-disc gap-2.5 pl-5 text-ink-soft">
        {b.list.map((t, i) => (
          <li key={i}>{linked(t)}</li>
        ))}
      </ul>
    );
  return (
    <dl className="mt-4 divide-y divide-line border-y border-line">
      {b.table.map(([k, v]) => (
        <div key={k} className="grid gap-1 py-3 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6">
          <dt className="font-semibold">{k}</dt>
          <dd className="text-ink-soft">{linked(v)}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function LegalPage({ params }: PageProps<"/legal/[doc]">) {
  const { doc: key } = await params;
  const entry = DOCS[key];
  if (!entry) notFound();
  const { doc, version } = entry;

  return (
    <main className="wrap max-w-3xl py-8">
      <Wordmark />
      <article className="py-12 md:py-16">
        <h1 className="h1">{doc.title}</h1>
        <p className="mt-2 text-sm text-muted">
          Version {version}, effective {versionDate(version)}
        </p>
        <p className="mt-6 text-lg text-ink-soft">{linked(doc.intro)}</p>

        <nav aria-label="On this page" className="mt-8 border-l-2 border-line pl-4">
          <ul className="grid gap-1.5 text-sm">
            {doc.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-ink-soft hover:text-ink">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {doc.sections.map((s) => (
          <section key={s.id} aria-labelledby={s.id} className="mt-12">
            <h2 id={s.id} className="h2 scroll-mt-8">
              {s.title}
            </h2>
            {s.blocks.map((b, i) => (
              <BlockView key={i} b={b} />
            ))}
          </section>
        ))}

        <footer className="mt-16 border-t border-line pt-6 text-sm text-muted">
          <p>
            {COMPANY.legal}, company number {COMPANY.number}, {COMPANY.address}. ICO registration {COMPANY.ico}.
          </p>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {OTHERS.filter((o) => o.key !== key).map((o) => (
              <Link key={o.key} href={`/legal/${o.key}`} className="link">
                {o.title}
              </Link>
            ))}
          </p>
        </footer>
      </article>
    </main>
  );
}
