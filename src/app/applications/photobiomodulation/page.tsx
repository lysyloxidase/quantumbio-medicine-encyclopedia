import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { TherapyCard } from "@/components/medical/TherapyCard";
import { getPhenomenon } from "@/lib/data";
import PhotobiomodulationContent from "@/content/applications/photobiomodulation.mdx";

export default function PhotobiomodulationPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("photobiomodulation")}>
      <PhotobiomodulationContent />
      <TherapyCard indications={["wound healing", "oral mucositis", "pain"]} mechanism="Red and near-infrared photons perturb chromophores and mitochondrial redox state." modality="Photobiomodulation" />
    </PhenomenonArticle>
  );
}
