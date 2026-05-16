import katex from "katex";

interface EquationCardProps {
  equation: string;
  title?: string;
  interpretation: string;
  medicalLink: string;
}

export function EquationCard({ equation, title = "Key equation", interpretation, medicalLink }: EquationCardProps) {
  const rendered = katex.renderToString(equation, {
    displayMode: true,
    throwOnError: false,
    strict: false
  });

  return (
    <section className="equation-card">
      <p className="eyebrow">{title}</p>
      <div aria-label={`${title} rendered equation`} className="equation-render" dangerouslySetInnerHTML={{ __html: rendered }} />
      <p>{interpretation}</p>
      <p>
        <strong>Medical link:</strong> {medicalLink}
      </p>
    </section>
  );
}
