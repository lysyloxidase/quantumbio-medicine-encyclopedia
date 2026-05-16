import { ClinicalRelevanceBox } from "@/components/content/ClinicalRelevanceBox";
import { DecisiveStudy } from "@/components/content/DecisiveStudy";
import { EquationCard } from "@/components/content/EquationCard";
import { ParameterTable } from "@/components/content/ParameterTable";
import { TierBadge } from "@/components/content/TierBadge";
import { TranslationOutlook } from "@/components/content/TranslationOutlook";
import { ConditionsList } from "@/components/medical/ConditionsList";
import type { MedicalPhenomenon } from "@/lib/types";
import type { ReactNode } from "react";

interface PhenomenonArticleProps {
  phenomenon: MedicalPhenomenon;
  children?: ReactNode;
}

export function PhenomenonArticle({ phenomenon, children }: PhenomenonArticleProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: phenomenon.name,
    description: phenomenon.tier_justification,
    articleSection: phenomenon.section,
    about: [phenomenon.medical_specialty, phenomenon.quantum_effect],
    citation: phenomenon.decisive_studies.map((study) => `https://doi.org/${study.doi}`),
    isAccessibleForFree: true,
    learningResourceType: "Educational resource"
  };

  return (
    <main className="page-shell">
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} type="application/ld+json" />
      <header className="article-header">
        <div className="article-meta">
          <TierBadge tier={phenomenon.tier} justification={phenomenon.tier_justification} />
          <span className="mono">{phenomenon.section}</span>
          <span className="tier-badge">{phenomenon.medical_specialty}</span>
          <span className="tier-badge">{phenomenon.quantum_effect.replace("_", " ")}</span>
        </div>
        <h1>{phenomenon.name}</h1>
        <p className="lede">{phenomenon.tier_justification}</p>
      </header>
      <div className="article-panel">
        <div className="grid">
          <EquationCard
            equation={phenomenon.key_equation}
            interpretation={`The expression captures the controlling variable for ${phenomenon.quantum_effect.replace("_", " ")} in this topic.`}
            medicalLink={`Primary clinical frame: ${phenomenon.clinical_translation.indications.join(", ")}.`}
          />
          {children}
          <section>
            <p className="eyebrow">Decisive studies</p>
            <div className="grid two">
              {phenomenon.decisive_studies.map((study) => (
                <DecisiveStudy key={study.doi} study={study} />
              ))}
            </div>
          </section>
          {phenomenon.contradicting_evidence ? (
            <section>
              <p className="eyebrow">Contradicting evidence</p>
              <div className="grid two">
                {phenomenon.contradicting_evidence.map((study) => (
                  <DecisiveStudy key={study.doi} study={study} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
        <aside className="grid">
          <ParameterTable parameters={[phenomenon.headline_parameter]} />
          <ClinicalRelevanceBox title="Medical application" indications={phenomenon.clinical_translation.indications}>
            <p>{phenomenon.clinical_translation.status} pathway with a {phenomenon.clinical_translation.timeline} horizon.</p>
          </ClinicalRelevanceBox>
          <TranslationOutlook translation={phenomenon.clinical_translation} />
          <ConditionsList conditions={phenomenon.clinical_translation.indications} />
        </aside>
      </div>
    </main>
  );
}
