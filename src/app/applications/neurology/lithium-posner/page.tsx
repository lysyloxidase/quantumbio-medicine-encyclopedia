import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { PosnerSpinDynamics } from "@/components/interactive/PosnerSpinDynamics";
import { DrugCard } from "@/components/medical/DrugCard";
import { getPhenomenon } from "@/lib/data";

export default function LithiumPosnerPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("lithium-posner")}>
      <DrugCard clinicalUse="Mood stabilization" mechanism="Isotope-sensitive nuclear spin hypotheses remain unproven for clinical response." name="Lithium salts" />
      <PosnerSpinDynamics />
    </PhenomenonArticle>
  );
}
