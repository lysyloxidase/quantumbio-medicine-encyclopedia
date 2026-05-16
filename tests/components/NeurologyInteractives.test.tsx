import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PosnerSpinDynamics } from "@/components/interactive/PosnerSpinDynamics";
import { TryptophanSuperradianceViz } from "@/components/interactive/TryptophanSuperradianceViz";

describe("neurology interactives", () => {
  it("PosnerSpinDynamics shows differential 6Li and 7Li evolution", () => {
    render(<PosnerSpinDynamics />);

    fireEvent.click(screen.getByRole("button", { name: "6Li" }));
    const lithium6Entropy = Number(screen.getByTestId("posner-entropy").textContent);

    fireEvent.click(screen.getByRole("button", { name: "7Li" }));
    const lithium7Entropy = Number(screen.getByTestId("posner-entropy").textContent);

    expect(lithium7Entropy).not.toBe(lithium6Entropy);
    expect(screen.getByTestId("posner-isotope")).toHaveTextContent("I = 3/2");
  });

  it("TryptophanSuperradianceViz increases Dicke enhancement with more dipoles", () => {
    render(<TryptophanSuperradianceViz />);

    fireEvent.change(screen.getByLabelText("Dipoles N"), { target: { value: "10" } });
    const smallNetwork = Number(screen.getByTestId("superradiance-enhancement").textContent);

    fireEvent.change(screen.getByLabelText("Dipoles N"), { target: { value: "100000" } });
    const megaNetwork = Number(screen.getByTestId("superradiance-enhancement").textContent);

    expect(megaNetwork).toBeGreaterThan(smallNetwork);
    expect(screen.getByText("Gamma = N Gamma0")).toBeInTheDocument();
  });
});
