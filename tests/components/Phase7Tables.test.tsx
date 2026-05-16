import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ComputationalToolboxTable } from "@/components/content/ComputationalToolboxTable";
import { DecisiveStudiesTable } from "@/components/content/DecisiveStudiesTable";
import { Quiz } from "@/components/content/Quiz";
import { decisiveStudies } from "@/lib/data";

function firstDataRow(tableTestId: string) {
  return within(screen.getByTestId(tableTestId)).getAllByRole("row")[1];
}

describe("phase 7 interactive references", () => {
  it("DecisiveStudiesTable filters by tier, phenomenon, year, and specialty", () => {
    render(<DecisiveStudiesTable studies={decisiveStudies} />);

    expect(screen.getByTestId("decisive-study-count")).toHaveTextContent("26 of 26");

    fireEvent.change(screen.getByLabelText("Filter by tier"), { target: { value: "1" } });
    expect(screen.getByTestId("decisive-study-count").textContent).toMatch(/of 26/);

    fireEvent.change(screen.getByLabelText("Filter by phenomenon"), { target: { value: "Rhodopsin conical intersection" } });
    fireEvent.change(screen.getByLabelText("Filter by year"), { target: { value: "2010" } });
    fireEvent.change(screen.getByLabelText("Filter by medical specialty"), { target: { value: "Ophthalmology" } });

    expect(screen.getByTestId("decisive-study-count")).toHaveTextContent("1 of 26");
    expect(within(firstDataRow("decisive-studies-table")).getByText("D11")).toBeInTheDocument();
  });

  it("ComputationalToolboxTable includes the package reference and sorts", () => {
    render(<ComputationalToolboxTable />);

    expect(screen.getByText("QuTiP")).toBeInTheDocument();
    expect(screen.getByText("Spinach")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Package/ }));

    expect(within(firstDataRow("computational-toolbox-table")).getByText("Spinach")).toBeInTheDocument();
  });

  it("Quiz serves at least five questions with explainers for a medical topic", () => {
    render(<Quiz topic="deuterated drugs" />);

    expect(screen.getAllByRole("group").length).toBeGreaterThanOrEqual(5);
    fireEvent.click(screen.getByRole("button", { name: "Deutetrabenazine" }));

    expect(screen.getByText(/Correct/)).toBeInTheDocument();
    expect(screen.getByText(/first FDA-approved deuterated drug/)).toBeInTheDocument();
  });
});
