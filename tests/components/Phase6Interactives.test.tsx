import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DiagnosticComparisonViz } from "@/components/charts/DiagnosticComparisonViz";
import { HyperfineCompass } from "@/components/interactive/HyperfineCompass";

describe("phase 6 interactives", () => {
  it("HyperfineCompass exposes the mT in-vitro versus microtesla in-vivo sensitivity gap", () => {
    render(<HyperfineCompass />);

    expect(screen.getByTestId("compass-sensitivity-gap")).toHaveTextContent("mT in vitro vs 50 microtesla in vivo");
    expect(screen.getByTestId("compass-regime")).toHaveTextContent("in-vivo microtesla regime");

    fireEvent.change(screen.getByLabelText("B field strength microtesla"), { target: { value: "1000" } });

    expect(screen.getByTestId("compass-regime")).toHaveTextContent("in-vitro mT test regime");
  });

  it("DiagnosticComparisonViz sorts modalities by sensitivity", () => {
    render(<DiagnosticComparisonViz />);

    const firstBodyRow = screen.getAllByRole("row")[1];
    expect(within(firstBodyRow).getByText("SQUID-MEG/MCG")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Sensitivity/ }));

    const descendingFirstBodyRow = screen.getAllByRole("row")[1];
    expect(within(descendingFirstBodyRow).getByText("EPR / Overhauser MRI")).toBeInTheDocument();
  });
});
