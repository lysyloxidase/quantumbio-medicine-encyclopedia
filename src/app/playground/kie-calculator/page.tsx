import { KIECalculator } from "@/components/interactive/KIECalculator";

export default function KieCalculatorPlayground() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Playground</p>
        <h1>H/D/T isotope effects</h1>
      </header>
      <KIECalculator />
    </main>
  );
}
