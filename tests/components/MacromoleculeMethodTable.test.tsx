import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MacromoleculeMethodTable } from "@/components/content/MacromoleculeMethodTable";

function firstDataCell() {
  const rows = within(screen.getByTestId("method-table")).getAllByRole("row");
  return within(rows[1]).getAllByRole("cell")[0];
}

describe("MacromoleculeMethodTable", () => {
  it("sorts columns when headers are selected", () => {
    render(<MacromoleculeMethodTable />);

    expect(firstDataCell()).toHaveTextContent("CASSCF/CASPT2");
    fireEvent.click(screen.getByRole("button", { name: /Method/i }));
    expect(firstDataCell()).toHaveTextContent("Surface hopping");

    fireEvent.click(screen.getByRole("button", { name: /Scaling/i }));
    expect(firstDataCell()).toHaveTextContent("CASSCF/CASPT2");
    fireEvent.click(screen.getByRole("button", { name: /Scaling/i }));
    expect(firstDataCell()).toHaveTextContent("PIMD/CMD/RPMD");
  });
});
