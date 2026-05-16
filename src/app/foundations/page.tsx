import { PhenomenonCard } from "@/components/content/PhenomenonCard";
import { TOC } from "@/components/layout/TOC";
import { getFoundationPhenomena } from "@/lib/data";
import { getPhenomenonHref } from "@/lib/routes";

export default function FoundationsPage() {
  const foundations = getFoundationPhenomena();

  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Part I</p>
        <h1>Foundations</h1>
        <p className="lede">Six quantum-mechanical concepts, macromolecule-scale modeling methods, and decoherence constraints used across the medicine-facing encyclopedia.</p>
      </header>
      <div className="article-panel">
        <section className="grid two">
          {foundations.map((phenomenon) => (
            <PhenomenonCard href={getPhenomenonHref(phenomenon.slug)} key={phenomenon.slug} phenomenon={phenomenon} />
          ))}
        </section>
        <TOC items={foundations.map((item) => ({ href: getPhenomenonHref(item.slug), label: `${item.section} ${item.name}` }))} />
      </div>
    </main>
  );
}
