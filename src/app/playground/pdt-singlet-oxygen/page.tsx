import { SingletOxygenYield } from "@/components/interactive/SingletOxygenYield";

export default function PdtSingletOxygenPlayground() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Playground</p>
        <h1>Photosensitizer yield calculator</h1>
      </header>
      <SingletOxygenYield />
    </main>
  );
}
