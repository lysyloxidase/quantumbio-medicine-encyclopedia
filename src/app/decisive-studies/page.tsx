import type { Metadata } from "next";
import { DecisiveStudiesTable } from "@/components/content/DecisiveStudiesTable";
import { decisiveStudies } from "@/lib/data";

export const metadata: Metadata = {
  title: "Decisive Studies | QuantumBio Medicine",
  description: "Sortable and filterable 26-entry evidence table for medical quantum biology."
};

export default function DecisiveStudiesPage() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Part IV</p>
        <h1>Decisive studies</h1>
        <p className="lede">Twenty-six papers and experiments that define what each claim must explain.</p>
      </header>
      <DecisiveStudiesTable studies={decisiveStudies} />
    </main>
  );
}
