import { EquationCard } from "@/components/content/EquationCard";
import { equations } from "@/lib/equations";

export default function EquationsPage() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Part VI</p>
        <h1>Equation appendix</h1>
        <p className="lede">Core quantitative anchors used throughout the encyclopedia.</p>
      </header>
      <section className="grid two">
        {equations.map((equation) => (
          <EquationCard
            equation={equation.latex}
            interpretation={equation.interpretation}
            key={equation.name}
            medicalLink="Use only when the variables can be measured or bounded in the biological system."
            title={equation.name}
          />
        ))}
      </section>
    </main>
  );
}
