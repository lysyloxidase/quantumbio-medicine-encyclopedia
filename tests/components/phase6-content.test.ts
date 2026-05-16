import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const contentRoot = path.join(process.cwd(), "src", "content", "applications");

function readApplication(fileName: string) {
  return fs.readFileSync(path.join(contentRoot, fileName), "utf8");
}

describe("phase 6 application content", () => {
  it("M16 shows the in-vitro mT versus in-vivo microtesla sensitivity gap and driven-motion resolution", () => {
    const content = readApplication("magnetic-therapy.mdx");

    expect(content).toContain("mT vs in-vivo microtesla sensitivity gap");
    expect(content).toContain("Driven-motion resolution");
    expect(content).toContain("10.1021/acs.jpclett.2c02840");
  });

  it("M17 presents both CCO-supporting and CCO-independent evidence", () => {
    const content = readApplication("photobiomodulation.mdx");

    expect(content).toContain("10.1038/srep30540");
    expect(content).toContain("10.1016/j.jphotobiol.2019.03.015");
    expect(content).toContain("CCO is not strictly required");
  });

  it("M18 compares wearable or portable OPM-MCG/OPM platforms against SQUID systems", () => {
    const content = readApplication("cardiology.mdx");

    expect(content).toContain("OPM-MCG Versus SQUID");
    expect(content).toContain("wearable");
    expect(content).toContain("10.1016/j.heliyon.2024.e29092");
  });

  it("M19 prominently cites the Buchachenko Mg-25 isotope-effect literature", () => {
    const content = readApplication("immunology.mdx");

    expect(content).toContain("25Mg");
    expect(content).toContain("10.1021/jp308727w");
    expect(content).toContain("Buchachenko");
  });

  it("M22 flags biophoton reproducibility as limited", () => {
    const content = readApplication("misfolding.mdx");

    expect(content).toContain("biophoton reproducibility limited");
    expect(content).toContain("10.1007/s00259-020-05133-x");
  });

  it("M23 explicitly flags quantum telomeres as red-tier speculation", () => {
    const content = readApplication("aging.mdx");

    expect(content).toContain("Quantum Telomeres");
    expect(content).toContain("<TierBadge tier={3}");
    expect(content).toContain("red-tier claim");
  });

  it("M24 separates green-tier aPDT from yellow-tier magnetic antibacterial effects", () => {
    const content = readApplication("antimicrobials.mdx");

    expect(content).toContain("<TierBadge tier={1}");
    expect(content).toContain("<TierBadge tier={2}");
    expect(content).toContain("Green-Tier: Antimicrobial PDT");
    expect(content).toContain("Yellow-Tier: Magnetic Antibacterial Effects");
  });
});
