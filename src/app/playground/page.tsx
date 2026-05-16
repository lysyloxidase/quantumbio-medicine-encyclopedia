import Link from "next/link";

const playgrounds = [
  ["WKB tunneling", "/playground/wkb-tunneling"],
  ["KIE calculator", "/playground/kie-calculator"],
  ["ROS partitioning", "/playground/radical-pair-ros"],
  ["Marcus rate", "/playground/marcus-rate"],
  ["PDT singlet oxygen", "/playground/pdt-singlet-oxygen"],
  ["BNCT cross-section", "/playground/bnct-cross-section"],
  ["Conical intersection", "/playground/conical-intersection"],
  ["Hyperfine compass", "/playground/hyperfine-spin-dynamics"]
];

export default function PlaygroundPage() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Playground</p>
        <h1>Interactive calculators</h1>
      </header>
      <section className="grid three">
        {playgrounds.map(([label, href]) => (
          <Link className="medical-card" href={href} key={href}>
            <h3>{label}</h3>
            <p>Open model</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
