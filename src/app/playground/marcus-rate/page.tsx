import { MarcusRateCalc } from "@/components/interactive/MarcusRateCalc";

export default function MarcusRatePlayground() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Playground</p>
        <h1>Marcus ET rate calculator</h1>
      </header>
      <MarcusRateCalc />
    </main>
  );
}
