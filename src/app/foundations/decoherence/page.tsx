import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";

export default function DecoherencePage() {
  return <PhenomenonArticle phenomenon={getPhenomenon("decoherence")} />;
}
