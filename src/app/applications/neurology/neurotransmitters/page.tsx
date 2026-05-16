import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";
import NeurotransmittersContent from "@/content/applications/neurology/neurotransmitters.mdx";

export default function NeurotransmittersPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("neurotransmitters")}>
      <NeurotransmittersContent />
    </PhenomenonArticle>
  );
}
