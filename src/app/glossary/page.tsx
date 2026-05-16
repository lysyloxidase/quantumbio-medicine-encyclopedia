import { glossary } from "@/lib/data";

export default function GlossaryPage() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Glossary</p>
        <h1>Terms</h1>
        <p className="lede">Shared vocabulary for quantum biology, computation, and clinical translation.</p>
      </header>
      <section className="grid three">
        {glossary.map((entry) => (
          <article className="medical-card" key={entry.term}>
            <h3>{entry.term}</h3>
            <p>{entry.definition}</p>
            <div className="pill-row">
              {entry.related.map((item) => (
                <span className="tier-badge" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
