interface TherapyCardProps {
  modality: string;
  mechanism: string;
  indications: string[];
}

export function TherapyCard({ modality, mechanism, indications }: TherapyCardProps) {
  return (
    <article className="medical-card">
      <p className="eyebrow">Therapy</p>
      <h3>{modality}</h3>
      <p>{mechanism}</p>
      <div className="pill-row">
        {indications.map((indication) => (
          <span className="tier-badge" key={indication}>
            {indication}
          </span>
        ))}
      </div>
    </article>
  );
}
