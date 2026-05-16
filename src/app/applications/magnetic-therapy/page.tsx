import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { TherapyCard } from "@/components/medical/TherapyCard";
import { getPhenomenon } from "@/lib/data";

export default function MagneticTherapyPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("magnetic-therapy")}>
      <TherapyCard indications={["depression", "bone healing", "pain"]} mechanism="Clinical effects range from classical induction to debated spin-biochemical pathways." modality="PEMF, TMS, and cryomagnetic modalities" />
    </PhenomenonArticle>
  );
}
