import type { Metadata } from "next";
import { ControversyPanel } from "@/components/content/ControversyPanel";
import { controversies } from "@/lib/data";

export const metadata: Metadata = {
  title: "Controversies | QuantumBio Medicine",
  description: "Six evidence-balanced controversies in medical quantum biology with primary citations on both sides."
};

export default function ControversiesPage() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Part V</p>
        <h1>Controversies</h1>
        <p className="lede">Cross-cutting debates where decisive experiments matter more than rhetoric.</p>
      </header>
      <section className="grid">
        {controversies.map((controversy) => (
          <ControversyPanel controversy={controversy} key={controversy.slug} />
        ))}
      </section>
    </main>
  );
}
