import type { Metadata } from "next";
import { EquationCard } from "@/components/content/EquationCard";
import { equations } from "@/lib/equations";

export const metadata: Metadata = {
  title: "Equation Appendix | QuantumBio Medicine",
  description: "KaTeX-rendered equations for tunneling, open systems, radical pairs, Marcus theory, superradiance, KIE, and ENAQT."
};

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
            medicalLink={equation.medicalLink}
            title={equation.name}
          />
        ))}
      </section>
    </main>
  );
}
