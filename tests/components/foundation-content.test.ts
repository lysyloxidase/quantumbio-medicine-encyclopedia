import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const concepts = ["tunneling", "coherence", "entanglement", "spin", "open-systems", "enaqt"];

describe("foundation concept content", () => {
  it.each(concepts)("links %s to at least one medical application", (slug) => {
    const content = fs.readFileSync(path.join(process.cwd(), "src", "content", "foundations", `${slug}.mdx`), "utf8");

    expect(content).toContain("/applications/");
  });

  it("states the Tegmark caveat precisely", () => {
    const content = fs.readFileSync(path.join(process.cwd(), "src", "content", "foundations", "decoherence.mdx"), "utf8");

    expect(content).toContain("applies only to mesoscopic position superpositions");
    expect(content).toContain("not to relevant biological degrees of freedom");
  });
});
