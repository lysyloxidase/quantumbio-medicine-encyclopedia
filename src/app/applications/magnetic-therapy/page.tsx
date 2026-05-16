import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { HyperfineCompass } from "@/components/interactive/HyperfineCompass";
import { TherapyCard } from "@/components/medical/TherapyCard";
import { getPhenomenon } from "@/lib/data";
import MagneticTherapyContent from "@/content/applications/magnetic-therapy.mdx";

export default function MagneticTherapyPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("magnetic-therapy")}>
      <MagneticTherapyContent />
      <TherapyCard indications={["depression", "bone healing", "pain"]} mechanism="Clinical effects range from classical induction to debated spin-biochemical pathways." modality="PEMF, TMS, and cryomagnetic modalities" />
      <HyperfineCompass />
    </PhenomenonArticle>
  );
}
