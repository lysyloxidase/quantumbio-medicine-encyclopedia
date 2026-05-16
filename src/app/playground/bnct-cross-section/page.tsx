import { BNCTReactionViz } from "@/components/interactive/BNCTReactionViz";

export default function BnctCrossSectionPlayground() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Playground</p>
        <h1>Boron neutron capture</h1>
      </header>
      <BNCTReactionViz />
    </main>
  );
}
