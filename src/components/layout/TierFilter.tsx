"use client";

import { Filter, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { EvidenceTier } from "@/lib/types";

const tiers: Array<{ tier: EvidenceTier; label: string; emoji: string }> = [
  { tier: 1, label: "Robust", emoji: "🟢" },
  { tier: 2, label: "Plausible", emoji: "🟡" },
  { tier: 3, label: "Speculative", emoji: "🔴" }
];

export function TierFilter() {
  const [activeTier, setActiveTier] = useState<EvidenceTier | "all">("all");

  useEffect(() => {
    if (activeTier === "all") {
      delete document.documentElement.dataset.tierFilter;
      return;
    }

    document.documentElement.dataset.tierFilter = String(activeTier);
  }, [activeTier]);

  return (
    <div className="filters" aria-label="Evidence tier filter">
      <Filter aria-hidden="true" size={16} />
      {tiers.map(({ tier, label, emoji }) => (
        <button
          aria-label={`Show ${label} tier content`}
          aria-pressed={activeTier === tier}
          className={`filter-button tier-${tier} ${activeTier === tier ? "active" : ""}`}
          key={tier}
          onClick={() => setActiveTier(tier)}
          title={`Show ${emoji} ${label}`}
          type="button"
        >
          <span aria-hidden="true">{emoji}</span>
        </button>
      ))}
      <button
        aria-label="Show all evidence tiers"
        aria-pressed={activeTier === "all"}
        className={`filter-button ${activeTier === "all" ? "active" : ""}`}
        onClick={() => setActiveTier("all")}
        title="Show all tiers"
        type="button"
      >
        <X aria-hidden="true" />
      </button>
    </div>
  );
}
