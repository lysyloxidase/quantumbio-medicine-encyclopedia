interface DrugCardProps {
  name: string;
  mechanism: string;
  clinicalUse: string;
}

export function DrugCard({ name, mechanism, clinicalUse }: DrugCardProps) {
  return (
    <article className="medical-card">
      <p className="eyebrow">Drug</p>
      <h3>{name}</h3>
      <p>{mechanism}</p>
      <p>
        <strong>Use:</strong> {clinicalUse}
      </p>
    </article>
  );
}
