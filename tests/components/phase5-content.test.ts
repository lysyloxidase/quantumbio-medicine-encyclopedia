import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const contentRoot = path.join(process.cwd(), "src", "content", "applications");

function readApplication(...segments: string[]) {
  return fs.readFileSync(path.join(contentRoot, ...segments), "utf8");
}

describe("phase 5 application content", () => {
  it("M12 links retinitis pigmentosa mutations to conical-intersection failure modes", () => {
    const content = readApplication("ophthalmology", "retinal-diseases.mdx");

    expect(content).toContain("P23H");
    expect(content).toContain("T17M");
    expect(content).toContain("conical-intersection seam");
    expect(content).toContain("lowered quantum yield");
  });

  it("M14 sources every deuterated or related drug example to clinical literature", () => {
    const content = readApplication("pharmacology", "deuterated-drugs.mdx");

    for (const doi of [
      "10.1177/1060028018797110",
      "10.1002/cpdd.882",
      "10.1200/JCO.21.00163",
      "10.1007/s00415-022-11501-4",
      "10.1124/dmd.111.042770"
    ]) {
      expect(content).toContain(doi);
    }

    expect(content).toContain("Dextromethorphan plus bupropion");
    expect(content).toContain("not a deuterated drug");
  });

  it("M21 lists all established and emerging quantum drug-design methods", () => {
    const content = readApplication("pharmacology", "quantum-drug-design.mdx");

    for (const method of ["DFT-based virtual screening", "CASPT2", "CASSCF", "PIMD-based pharmacology", "ANI-2x", "MACE", "Allegro", "AIMNet2", "UCCSD-VQE"]) {
      expect(content).toContain(method);
    }

    expect(content).toContain("not yet superior to classical CASPT2");
  });
});
