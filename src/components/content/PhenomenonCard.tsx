import Link from "next/link";
import { TierBadge } from "@/components/content/TierBadge";
import type { MedicalPhenomenon } from "@/lib/types";

interface PhenomenonCardProps {
  phenomenon: MedicalPhenomenon;
  href: string;
}

export function PhenomenonCard({ phenomenon, href }: PhenomenonCardProps) {
  return (
    <article className="card tier-content specialty-content" data-specialty={phenomenon.medical_specialty} data-tier={phenomenon.tier} style={{ padding: 18 }}>
      <div className="article-meta">
        <TierBadge tier={phenomenon.tier} justification={phenomenon.tier_justification} />
        <span className="mono">{phenomenon.section}</span>
      </div>
      <h3>
        <Link href={href}>{phenomenon.name}</Link>
      </h3>
      <p>{phenomenon.tier_justification}</p>
      <p className="mono">
        {phenomenon.headline_parameter.name}: {phenomenon.headline_parameter.value}
      </p>
    </article>
  );
}
