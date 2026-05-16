import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const neurologyContentDir = path.join(process.cwd(), "src", "content", "applications", "neurology");

function readNeurology(fileName: string) {
  return fs.readFileSync(path.join(neurologyContentDir, fileName), "utf8");
}

describe("neurology and psychiatry application content", () => {
  it("M5 prominently displays the Wellesley epothilone-B tier-upgrade driver", () => {
    const content = readNeurology("orch-or-anesthesia.mdx");

    expect(content).toContain("THE MT-STABILIZER EPOTHILONE B DELAYS LOSS OF RIGHTING REFLEX");
    expect(content).toContain("tier-upgrade driver");
    expect(content).toContain("10.1523/ENEURO.0291-24.2024");
  });

  it("M6 presents Posner and radical-pair lithium models side-by-side", () => {
    const content = readNeurology("lithium-posner.mdx");

    expect(content).toContain("Model A");
    expect(content).toContain("Fisher Posner-molecule model");
    expect(content).toContain("Model B");
    expect(content).toContain("Radical-pair lithium model");
    expect(content).toContain("10.1073/pnas.2423211122");
  });

  it("M7 states that all consciousness frameworks remain speculative", () => {
    const content = readNeurology("consciousness.mdx");

    expect(content).toContain("ALL frameworks remain speculative");
  });

  it("M8 anchors superradiance to Dicke enhancement and more than 100000 dipoles", () => {
    const content = readNeurology("tryptophan-superradiance.mdx");

    expect(content).toContain("Gamma_{super}=N");
    expect(content).toContain("10^5");
    expect(content).toContain("10.1021/acs.jpcb.3c07936");
  });

  it("M9 cites the Rishabh hypomagnetic neurogenesis model", () => {
    const content = readNeurology("magnetic-eeg.mdx");

    expect(content).toContain("10.1371/journal.pcbi.1010198");
    expect(content).toContain("hypomagnetic-field impairment of adult hippocampal neurogenesis");
  });

  it("M10 separates standard QM from non-trivial speculative claims", () => {
    const content = readNeurology("neurotransmitters.mdx");

    expect(content).toContain("## Standard Quantum Chemistry");
    expect(content).toContain("<TierBadge tier={1}");
    expect(content).toContain("## Non-Trivial Quantum Claims");
    expect(content).toContain("<TierBadge tier={3}");
  });
});
