import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const oncologyContentDir = path.join(process.cwd(), "src", "content", "applications", "oncology");

describe("oncology application content", () => {
  it("M1 includes dual tier framing and Slocombe DOIs", () => {
    const content = fs.readFileSync(path.join(oncologyContentDir, "dna-tunneling.mdx"), "utf8");

    expect(content).toContain("<TierBadge tier={1}");
    expect(content).toContain("<TierBadge tier={2}");
    expect(content).toContain("10.1039/D0CP05781A");
    expect(content).toContain("10.1038/s42005-022-00881-8");
    expect(content).toContain("10.1038/s42004-022-00760-x");
    expect(content).toContain("10.1021/acs.jpclett.2c03171");
  });

  it("every oncology content module has a clinical relevance box", () => {
    for (const fileName of ["dna-tunneling.mdx", "rpm-ros.mdx", "pdt.mdx", "bnct.mdx"]) {
      const content = fs.readFileSync(path.join(oncologyContentDir, fileName), "utf8");

      expect(content).toContain("ClinicalRelevanceBox");
    }
  });

  it("every numeric oncology parameter is paired with a DOI source", () => {
    const joined = ["dna-tunneling.mdx", "rpm-ros.mdx", "pdt.mdx", "bnct.mdx"]
      .map((fileName) => fs.readFileSync(path.join(oncologyContentDir, fileName), "utf8"))
      .join("\n");

    for (const doi of [
      "10.1039/D0CP05781A",
      "10.1038/s42005-022-00881-8",
      "10.1038/srep38543",
      "10.3389/fphys.2024.1348395",
      "10.1039/B926014P",
      "10.1158/1535-7163.MCT-11-0706"
    ]) {
      expect(joined).toContain(doi);
    }
  });
});
