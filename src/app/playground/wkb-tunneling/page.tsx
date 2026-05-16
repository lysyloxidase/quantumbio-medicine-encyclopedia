import { WKBTunnelingViz } from "@/components/interactive/WKBTunnelingViz";

export default function WkbTunnelingPlayground() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Playground</p>
        <h1>WKB barrier explorer</h1>
      </header>
      <WKBTunnelingViz />
    </main>
  );
}
