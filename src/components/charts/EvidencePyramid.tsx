import { TierBadge } from "@/components/content/TierBadge";

const rows = [
  {
    tier: 1 as const,
    title: "Robust",
    text: "Approved, directly measured, or repeatedly reproduced mechanisms."
  },
  {
    tier: 2 as const,
    title: "Plausible",
    text: "Mechanistically coherent but not yet decisive in clinical systems."
  },
  {
    tier: 3 as const,
    title: "Speculative",
    text: "Interesting, testable, and clearly separated from medical claims."
  }
];

export function EvidencePyramid() {
  return (
    <section className="grid three" aria-label="Three-tier evidence system">
      {rows.map((row) => (
        <article className="card tier-content" data-tier={row.tier} key={row.tier} style={{ padding: 18 }}>
          <TierBadge tier={row.tier} justification={row.text} />
          <h3>{row.title}</h3>
          <p>{row.text}</p>
        </article>
      ))}
    </section>
  );
}
