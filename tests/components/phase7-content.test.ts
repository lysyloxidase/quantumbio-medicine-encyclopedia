import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { controversies, decisiveStudies, glossary, parameters, timeline } from "@/lib/data";
import { equations } from "@/lib/equations";

describe("phase 7 reference content", () => {
  it("ships the complete 26-entry decisive studies table with primary DOI fields", () => {
    expect(decisiveStudies).toHaveLength(26);

    for (const study of decisiveStudies) {
      expect(study.phenomenon).toBeTruthy();
      expect(study.domain).toBeTruthy();
      expect(study.year).toBeGreaterThan(1900);
      expect(study.doi).toMatch(/^(10\.|PMC)/);
    }
  });

  it("ships six controversies with at least two citations on each side", () => {
    expect(controversies).toHaveLength(6);

    for (const controversy of controversies) {
      expect(controversy.pro).not.toHaveLength(0);
      expect(controversy.contra).not.toHaveLength(0);
      expect(controversy.pro_citations?.length).toBeGreaterThanOrEqual(2);
      expect(controversy.contra_citations?.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("renders the complete nine-equation appendix with medical links", () => {
    expect(equations).toHaveLength(9);

    for (const equation of equations) {
      expect(equation.latex).toContain("\\");
      expect(equation.interpretation.length).toBeGreaterThan(20);
      expect(equation.medicalLink).toMatch(/M\d|ENAQT/);
    }
  });

  it("includes a 30-plus event timeline and 200-plus glossary terms", () => {
    expect(timeline.length).toBeGreaterThanOrEqual(30);
    expect(glossary.length).toBeGreaterThanOrEqual(200);
  });

  it("keeps every parameter tied to a primary DOI", () => {
    for (const parameter of parameters) {
      expect(parameter.doi).toMatch(/^10\./);
    }
  });

  it("removes named commercial product examples from encyclopedia content", () => {
    const root = process.cwd();
    const targets = ["src/content", "src/data", "src/app", "tests/components/phase5-content.test.ts"].flatMap((segment) => {
      const target = path.join(root, segment);
      if (fs.statSync(target).isDirectory()) {
        return fs.readdirSync(target, { recursive: true }).map((file) => path.join(target, String(file)));
      }
      return [target];
    });
    const joined = targets
      .filter((file) => fs.existsSync(file) && fs.statSync(file).isFile())
      .filter((file) => /\.(mdx|tsx|ts|json)$/.test(file))
      .map((file) => fs.readFileSync(file, "utf8"))
      .join("\n");

    const disallowedNames = ["Aus" + "tedo", "Auv" + "elity", "AXS" + "-05", "Ver" + "cel"];
    for (const name of disallowedNames) {
      expect(joined).not.toContain(name);
    }
  });
});
