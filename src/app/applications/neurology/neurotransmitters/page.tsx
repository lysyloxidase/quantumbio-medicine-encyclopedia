import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";

export default function NeurotransmittersPage() {
  return <PhenomenonArticle phenomenon={getPhenomenon("neurotransmitters")} />;
}
