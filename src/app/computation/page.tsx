import { DOSensitivity } from "@/components/charts/DOSensitivity";
import { MolViewer } from "@/components/interactive/MolViewer";

const tools = [
  "QM/MM active-site modeling",
  "Path-integral molecular dynamics",
  "Lindblad and Redfield open-system dynamics",
  "Spin Hamiltonian propagation",
  "Marcus electron-transfer scans",
  "Monte Carlo radiation transport"
];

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
          <div className="grid two">
            {tools.map((tool) => (
              <article className="medical-card" key={tool}>
                <h3>{tool}</h3>
                <p>Use when the measured endpoint and the model scale match the biological question.</p>
              </article>
            ))}
          </div>
          <MolViewer />
        </section>
        <DOSensitivity />
      </div>
    </main>
  );
}
