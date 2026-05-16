import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { TherapyCard } from "@/components/medical/TherapyCard";
import { getPhenomenon } from "@/lib/data";
import MagneticEegContent from "@/content/applications/neurology/magnetic-eeg.mdx";

export default function MagneticEegPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("magnetic-eeg")}>
      <MagneticEegContent />
      <TherapyCard indications={["depression", "migraine", "motor mapping"]} mechanism="Time-varying magnetic fields induce cortical electric fields." modality="Transcranial magnetic stimulation" />
    </PhenomenonArticle>
  );
}
