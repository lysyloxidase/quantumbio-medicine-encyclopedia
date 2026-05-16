import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";

export default function CoherencePage() {
  return <PhenomenonArticle phenomenon={getPhenomenon("coherence")} />;
}
