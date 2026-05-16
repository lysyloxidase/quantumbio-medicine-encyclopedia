import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { BNCTReactionViz } from "@/components/interactive/BNCTReactionViz";
import { TherapyCard } from "@/components/medical/TherapyCard";
import { getPhenomenon } from "@/lib/data";

export default function BnctPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("bnct")}>
      <TherapyCard indications={["glioblastoma", "head and neck cancer"]} mechanism="Thermal neutrons capture on boron-10, producing short-range charged particles." modality="Boron neutron capture therapy" />
      <BNCTReactionViz />
    </PhenomenonArticle>
  );
}
