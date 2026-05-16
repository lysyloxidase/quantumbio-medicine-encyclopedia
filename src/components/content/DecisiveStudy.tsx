import { Citation } from "@/components/content/Citation";
import type { DecisiveStudy as Study } from "@/lib/types";

interface DecisiveStudyProps {
  study: Study;
}

export function DecisiveStudy({ study }: DecisiveStudyProps) {
  return (
    <article className="study-card">
      <p className="eyebrow">{study.year}</p>
      <h3>{study.title}</h3>
      <p>{study.authors}</p>
      <p>{study.finding}</p>
      <Citation doi={study.doi} label="CrossRef DOI" />
    </article>
  );
}
