import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TierBadge } from "@/components/content/TierBadge";

describe("TierBadge", () => {
  it.each([
    [1, "🟢", "Robust"],
    [2, "🟡", "Plausible"],
    [3, "🔴", "Speculative"]
  ] as const)("renders tier %s with the required emoji and tooltip", (tier, emoji, label) => {
    render(<TierBadge justification={`Tier ${tier} justification`} tier={tier} />);

    expect(screen.getByText(emoji)).toBeInTheDocument();
    expect(screen.getByLabelText(`Tier ${tier}: ${label}. Tier ${tier} justification`)).toBeInTheDocument();
    expect(screen.getByRole("tooltip")).toHaveTextContent(`Tier ${tier} justification`);
  });
});
