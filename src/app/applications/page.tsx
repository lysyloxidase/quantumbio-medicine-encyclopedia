import { PhenomenonCard } from "@/components/content/PhenomenonCard";
import { TopicFilter } from "@/components/layout/TopicFilter";
import { getApplicationPhenomena, specialties } from "@/lib/data";
import { getPhenomenonHref } from "@/lib/routes";

export default function ApplicationsPage() {
  const applications = getApplicationPhenomena();

  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Part II</p>
        <h1>Medical applications</h1>
        <p className="lede">Twenty-four application modules spanning oncology, neurology, ophthalmology, pharmacology, diagnostics, and redox medicine.</p>
        <TopicFilter specialties={specialties} />
      </header>
      <section className="grid three">
        {applications.map((phenomenon) => (
          <PhenomenonCard href={getPhenomenonHref(phenomenon.slug)} key={phenomenon.slug} phenomenon={phenomenon} />
        ))}
      </section>
    </main>
  );
}
