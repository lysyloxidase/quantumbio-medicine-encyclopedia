import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { PosnerSpinDynamics } from "@/components/interactive/PosnerSpinDynamics";
import { DrugCard } from "@/components/medical/DrugCard";
import { getPhenomenon } from "@/lib/data";
import LithiumPosnerContent from "@/content/applications/neurology/lithium-posner.mdx";

export default function LithiumPosnerPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("lithium-posner")}>
      <LithiumPosnerContent />
      <DrugCard clinicalUse="Mood stabilization" mechanism="Isotope-sensitive nuclear spin hypotheses are now testable through Posner and radical-pair models, but clinical response data are not yet isotope-specific." name="Lithium salts" />
      <PosnerSpinDynamics />
    </PhenomenonArticle>
  );
}
