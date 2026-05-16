import { ArrowRight, BookOpen, FlaskConical } from "lucide-react";
import Link from "next/link";
import { EvidencePyramid } from "@/components/charts/EvidencePyramid";
import { HeroSignal } from "@/components/charts/HeroSignal";
import { TranslationTimeline } from "@/components/charts/TranslationTimeline";
import { PhenomenonCard } from "@/components/content/PhenomenonCard";
import { getApplicationPhenomena } from "@/lib/data";
import { getPhenomenonHref } from "@/lib/routes";

export default function HomePage() {
  const applications = getApplicationPhenomena();
  const near = applications.filter((item) => item.clinical_translation.timeline === "near-term").length;
  const mid = applications.filter((item) => item.clinical_translation.timeline === "mid-term").length;
  const long = applications.filter((item) => item.clinical_translation.timeline === "long-term").length;

  return (
    <main>
      <section className="hero">
        <HeroSignal />
        <div className="hero-inner">
          <p className="eyebrow">QuantumBio in Medicine Encyclopedia</p>
          <h1>Medical quantum biology, sorted by evidence before excitement.</h1>
          <p className="lede">
            A clinical-facing map of tunneling, coherence, spin chemistry, open systems, and quantum diagnostics with explicit robust, plausible, and speculative tiers.
          </p>
          <div className="hero-actions">
            <Link className="action" href="/applications">
              <BookOpen aria-hidden="true" size={18} />
              Applications
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <Link className="action secondary" href="/playground/wkb-tunneling">
              <FlaskConical aria-hidden="true" size={18} />
              Playground
            </Link>
          </div>
        </div>
      </section>
      <section className="page-shell section">
        <p className="eyebrow">Evidence system</p>
        <h2>Three tiers for medical claims</h2>
        <p className="lede">Each page carries a tier badge with a justification, decisive studies, quantitative anchors, and clinical translation status.</p>
        <EvidencePyramid />
      </section>
      <section className="soft-band">
        <div className="page-shell section">
          <p className="eyebrow">Translation map</p>
          <h2>Near, mid, and long-term clinical horizons</h2>
          <TranslationTimeline near={near} mid={mid} long={long} />
        </div>
      </section>
      <section className="page-shell section">
        <p className="eyebrow">Starting points</p>
        <div className="grid three">
          {applications.slice(0, 6).map((phenomenon) => (
            <PhenomenonCard href={getPhenomenonHref(phenomenon.slug)} key={phenomenon.slug} phenomenon={phenomenon} />
          ))}
        </div>
      </section>
    </main>
  );
}
