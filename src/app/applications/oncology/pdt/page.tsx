import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { SingletOxygenYield } from "@/components/interactive/SingletOxygenYield";
import { TherapyCard } from "@/components/medical/TherapyCard";
import { getPhenomenon } from "@/lib/data";

export default function PdtPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("pdt")}>
      <TherapyCard indications={["actinic keratosis", "esophageal cancer"]} mechanism="Light-activated triplet photosensitizers transfer energy to oxygen." modality="Photodynamic therapy" />
      <SingletOxygenYield />
    </PhenomenonArticle>
  );
}
