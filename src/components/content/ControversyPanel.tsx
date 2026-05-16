import { Citation } from "@/components/content/Citation";
import { TierBadge } from "@/components/content/TierBadge";
import type { Controversy } from "@/lib/types";

interface ControversyPanelProps {
  controversy: Controversy;
}

export function ControversyPanel({ controversy }: ControversyPanelProps) {
  const proCitations = controversy.pro_citations ?? [];
  const contraCitations = controversy.contra_citations ?? [];
  const legacyCitations = controversy.citations ?? [];

  return (
    <article className="controversy-panel tier-content" data-tier={controversy.tier}>
      <div className="article-meta">
        <TierBadge tier={controversy.tier} justification="This controversy still needs decisive experiments before its clinical weight is settled." />
      </div>
      <h3>{controversy.title}</h3>
      <div className="split-list">
        <section>
          <p className="eyebrow">For</p>
          <ul className="list-clean">
            {controversy.pro.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <ul className="list-clean" aria-label={`${controversy.title} for citations`}>
            {proCitations.map((study) => (
              <li key={study.doi}>
                <strong>{study.title}</strong> ({study.year}) <Citation doi={study.doi} label={study.doi} />
              </li>
            ))}
          </ul>
        </section>
        <section>
          <p className="eyebrow">Against</p>
          <ul className="list-clean">
            {controversy.contra.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <ul className="list-clean" aria-label={`${controversy.title} against citations`}>
            {contraCitations.map((study) => (
              <li key={study.doi}>
                <strong>{study.title}</strong> ({study.year}) <Citation doi={study.doi} label={study.doi} />
              </li>
            ))}
          </ul>
        </section>
      </div>
      {legacyCitations.length ? (
        <ul className="list-clean">
          {legacyCitations.map((study) => (
            <li key={study.doi}>
              <strong>{study.title}</strong> ({study.year}) <Citation doi={study.doi} label="CrossRef" />
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
