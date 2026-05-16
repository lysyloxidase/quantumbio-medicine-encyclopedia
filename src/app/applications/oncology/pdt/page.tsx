import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { SingletOxygenYield } from "@/components/interactive/SingletOxygenYield";
import { TherapyCard } from "@/components/medical/TherapyCard";
import { getPhenomenon } from "@/lib/data";
import PdtContent from "@/content/applications/oncology/pdt.mdx";

export default function PdtPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("pdt")}>
      <PdtContent />
      <TherapyCard indications={["actinic keratosis", "esophageal cancer"]} mechanism="Light-activated triplet photosensitizers transfer energy to oxygen." modality="Photodynamic therapy" />
      <SingletOxygenYield />
    </PhenomenonArticle>
  );
}
