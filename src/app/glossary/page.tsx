import type { Metadata } from "next";
import { glossary } from "@/lib/data";

export const metadata: Metadata = {
  title: "Glossary | QuantumBio Medicine",
  description: "Cross-linked glossary of 200+ medical quantum biology terms."
};

export default function GlossaryPage() {
  const terms = new Set(glossary.map((entry) => entry.term));
  const slugify = (term: string) => term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Glossary</p>
        <h1>Terms</h1>
        <p className="lede">Shared vocabulary for quantum biology, computation, and clinical translation.</p>
      </header>
      <section className="grid three" data-testid="glossary-grid">
        {glossary.map((entry) => (
          <article className="medical-card" id={slugify(entry.term)} key={entry.term}>
            <h3>{entry.term}</h3>
            <p>{entry.definition}</p>
            <div className="pill-row">
              {entry.related.map((item) =>
                terms.has(item) ? (
                  <a className="tier-badge" href={`#${slugify(item)}`} key={item}>
                    {item}
                  </a>
                ) : (
                  <span className="tier-badge" key={item}>
                    {item}
                  </span>
                )
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
