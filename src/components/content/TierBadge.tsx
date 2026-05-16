import type { EvidenceTier } from "@/lib/types";

const tierMeta: Record<EvidenceTier, { emoji: string; label: string }> = {
  1: { emoji: "🟢", label: "Robust" },
  2: { emoji: "🟡", label: "Plausible" },
  3: { emoji: "🔴", label: "Speculative" }
};

interface TierBadgeProps {
  tier: EvidenceTier;
  justification: string;
}

export function TierBadge({ tier, justification }: TierBadgeProps) {
  const meta = tierMeta[tier];

  return (
    <span
      aria-label={`Tier ${tier}: ${meta.label}. ${justification}`}
      className="tier-badge"
      data-tier={tier}
      tabIndex={0}
      title={justification}
    >
      <span aria-hidden="true">{meta.emoji}</span>
      Tier {tier}: {meta.label}
      <span className="tier-tooltip" role="tooltip">
        {justification}
      </span>
    </span>
  );
}
