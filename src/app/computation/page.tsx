import type { Metadata } from "next";
import { ComputationalToolboxTable } from "@/components/content/ComputationalToolboxTable";

export const metadata: Metadata = {
  title: "Computational Toolbox | QuantumBio Medicine",
  description: "Quantum chemistry, spin dynamics, QM/MM, and path-integral tools used in medical quantum biology."
};

export default function ComputationPage() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Part III</p>
        <h1>Computation toolbox</h1>
        <p className="lede">Practical methods for moving from quantum mechanism to medically interpretable evidence.</p>
      </header>
      <div className="article-panel">
        <section className="grid">
          <ComputationalToolboxTable />
          <article className="medical-card">
            <p className="eyebrow">Model-selection rule</p>
            <p>Use the smallest model that still contains the relevant degree of freedom: electronic structure for bond breaking, spin dynamics for radical pairs, QM/MM for active sites, path integrals for nuclear quantum effects, and open-system methods when the environment is part of the mechanism.</p>
          </article>
        </section>
        <aside className="grid">
          <article className="medical-card">
            <p className="eyebrow">Performance boundary</p>
            <p>Heavy browser tools are intentionally absent here. Molecular viewers stay on structure pages, and Pyodide-style simulations stay on playground pages so the toolbox reference remains light.</p>
          </article>
        </aside>
      </div>
    </main>
  );
}
