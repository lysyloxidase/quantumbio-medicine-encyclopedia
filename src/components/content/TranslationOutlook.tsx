import type { ClinicalTranslation } from "@/lib/types";

interface TranslationOutlookProps {
  translation: ClinicalTranslation;
}

const statusText: Record<ClinicalTranslation["status"], string> = {
  approved: "Approved",
  trial: "Clinical trial",
  preclinical: "Preclinical",
  theoretical: "Theoretical"
};

export function TranslationOutlook({ translation }: TranslationOutlookProps) {
  return (
    <aside className="translation-box">
      <p className="eyebrow">Translation outlook</p>
      <h3>{statusText[translation.status]}</h3>
      <p>Timeline: {translation.timeline}</p>
      <div className="pill-row">
        {translation.indications.map((indication) => (
          <span className="tier-badge" key={indication}>
            {indication}
          </span>
        ))}
      </div>
    </aside>
  );
}
