import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { SingletOxygenYield } from "@/components/interactive/SingletOxygenYield";
import { TherapyCard } from "@/components/medical/TherapyCard";
import { getPhenomenon } from "@/lib/data";
import AntimicrobialsContent from "@/content/applications/antimicrobials.mdx";

export default function AntimicrobialsPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("antimicrobials")}>
      <AntimicrobialsContent />
      <TherapyCard indications={["biofilms", "wound care", "localized infection"]} mechanism="Photosensitized ROS damage microbial membranes and nucleic acids." modality="Antimicrobial photodynamic therapy" />
      <SingletOxygenYield />
    </PhenomenonArticle>
  );
}
