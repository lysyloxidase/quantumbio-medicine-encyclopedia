import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BlochSphereDephasing } from "@/components/interactive/BlochSphereDephasing";

describe("BlochSphereDephasing", () => {
  it("updates remaining coherence when the T2 slider changes", () => {
    render(<BlochSphereDephasing />);

    const before = Number(screen.getByTestId("bloch-coherence").textContent);
    fireEvent.change(screen.getByLabelText("T2 coherence time microseconds"), { target: { value: "1" } });
    const after = Number(screen.getByTestId("bloch-coherence").textContent);

    expect(after).toBeLessThan(before);
  });
});
