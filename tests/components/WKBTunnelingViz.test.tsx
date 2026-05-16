import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WKBTunnelingViz } from "@/components/interactive/WKBTunnelingViz";

function numericMetric(testId: string) {
  return Number(screen.getByTestId(testId).textContent);
}

describe("WKBTunnelingViz", () => {
  it("shows P450 preset KIE in the expected tunneling range", () => {
    render(<WKBTunnelingViz />);

    fireEvent.click(screen.getByRole("button", { name: "P450 C-H abstraction" }));

    const kie = numericMetric("wkb-kie");
    expect(kie).toBeGreaterThanOrEqual(8);
    expect(kie).toBeLessThanOrEqual(50);
  });

  it("shows tunneling enhancement for the DNA G-C preset", () => {
    render(<WKBTunnelingViz />);

    fireEvent.click(screen.getByRole("button", { name: "DNA G-C transfer" }));

    expect(numericMetric("wkb-enhancement")).toBeGreaterThan(100);
    expect(screen.getByText("Tunneling enhancement")).toBeInTheDocument();
  });
});
