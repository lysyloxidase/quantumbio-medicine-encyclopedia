import type { ReactNode } from "react";

interface ClinicalRelevanceBoxProps {
  title?: string;
  indications: string[];
  children: ReactNode;
}

export function ClinicalRelevanceBox({ title = "Clinical relevance", indications, children }: ClinicalRelevanceBoxProps) {
  return (
    <aside className="clinical-box">
      <p className="eyebrow">{title}</p>
      <div>{children}</div>
      <div className="pill-row" aria-label="Indications">
        {indications.map((indication) => (
          <span className="tier-badge" key={indication}>
            {indication}
          </span>
        ))}
      </div>
    </aside>
  );
}
