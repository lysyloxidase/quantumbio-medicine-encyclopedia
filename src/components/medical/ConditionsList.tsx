interface ConditionsListProps {
  conditions: string[];
}

export function ConditionsList({ conditions }: ConditionsListProps) {
  return (
    <section className="medical-card">
      <p className="eyebrow">Conditions</p>
      <ul className="list-clean">
        {conditions.map((condition) => (
          <li key={condition}>{condition}</li>
        ))}
      </ul>
    </section>
  );
}
