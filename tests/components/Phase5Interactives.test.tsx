import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ConicalIntersection } from "@/components/interactive/ConicalIntersection";
import { DeuteratedDrugCalculator } from "@/components/interactive/DeuteratedDrugCalculator";
import { KIECalculator } from "@/components/interactive/KIECalculator";
import { MarcusRateCalc } from "@/components/interactive/MarcusRateCalc";

describe("phase 5 interactives", () => {
  it("ConicalIntersection exposes 75 fs CI traversal and 200 fs product formation", () => {
    render(<ConicalIntersection />);

    expect(screen.getByTestId("ci-time")).toHaveTextContent("75 fs");

    fireEvent.change(screen.getByLabelText("Time fs"), { target: { value: "200" } });

    expect(screen.getByTestId("ci-product")).toHaveTextContent("200 fs");
    expect(Number(screen.getByTestId("ci-quantum-yield").textContent)).toBeGreaterThanOrEqual(0.6);
  });

  it("KIECalculator shows P450cam camphor with KIE greater than 50", () => {
    render(<KIECalculator />);

    fireEvent.click(screen.getByRole("button", { name: "P450cam camphor" }));

    expect(Number(screen.getByTestId("kie-observed").textContent)).toBeGreaterThan(50);
    expect(screen.getByText("Observed isotope effect exceeds the semi-classical zero-point limit, so tunneling is required.")).toBeInTheDocument();
  });

  it("DeuteratedDrugCalculator shows about 50 percent deutetrabenazine PK extension", () => {
    render(<DeuteratedDrugCalculator />);

    fireEvent.click(screen.getByRole("button", { name: "deutetrabenazine" }));

    expect(screen.getByTestId("deuterated-pk-extension")).toHaveTextContent("50%");
    expect(screen.getByText(/HTBZ active metabolite concentration/)).toBeInTheDocument();
  });

  it("MarcusRateCalc respiratory-chain example falls near the Moser-Dutton line", () => {
    render(<MarcusRateCalc />);

    fireEvent.click(screen.getByRole("button", { name: "Complex I N2-Q" }));

    expect(Math.abs(Number(screen.getByTestId("marcus-ruler-delta").textContent))).toBeLessThan(1);
    expect(screen.getByText("log10 kmax = 13 - 0.6(r - 3.6)")).toBeInTheDocument();
  });
});
