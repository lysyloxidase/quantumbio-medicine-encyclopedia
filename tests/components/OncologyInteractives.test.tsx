import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BNCTReactionViz } from "@/components/interactive/BNCTReactionViz";
import { DNAProtonTransferViz } from "@/components/interactive/DNAProtonTransferViz";
import { ROSPartitioningViz } from "@/components/interactive/ROSPartitioningViz";
import { SingletOxygenYield } from "@/components/interactive/SingletOxygenYield";

describe("oncology interactives", () => {
  it("DNAProtonTransferViz shows tunneling enhancement over classical transfer", () => {
    render(<DNAProtonTransferViz />);

    expect(Number(screen.getByTestId("dna-tunneling-ratio").textContent)).toBeGreaterThan(100);
    expect(screen.getByText("G*-T wobble")).toBeInTheDocument();
  });

  it("ROSPartitioningViz peaks at the 1.4 MHz Zeeman resonance for 50 microtesla", () => {
    render(<ROSPartitioningViz />);

    const peakRatio = Number(screen.getByTestId("ros-ratio").textContent);
    expect(screen.getByTestId("ros-resonance")).toHaveTextContent("1.40 MHz");

    fireEvent.change(screen.getByLabelText("RF frequency MHz"), { target: { value: "8" } });
    const offResonanceRatio = Number(screen.getByTestId("ros-ratio").textContent);

    expect(peakRatio).toBeGreaterThan(offResonanceRatio);
  });

  it("SingletOxygenYield reduces non-radiative loss when the CI barrier is raised", () => {
    render(<SingletOxygenYield />);

    const initialLoss = Number(screen.getByTestId("pdt-loss").textContent);
    fireEvent.change(screen.getByLabelText("CI barrier eV"), { target: { value: "1" } });
    const raisedBarrierLoss = Number(screen.getByTestId("pdt-loss").textContent);

    expect(raisedBarrierLoss).toBeLessThan(initialLoss);
  });

  it("BNCTReactionViz shows the 9 micrometer one-cell range scale", () => {
    render(<BNCTReactionViz />);

    expect(screen.getByTestId("bnct-range")).toHaveTextContent("9 micrometer");
    expect(screen.getByText("9 micrometer range, one cell scale")).toBeInTheDocument();
  });
});
