import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";

export default function ConsciousnessPage() {
  return <PhenomenonArticle phenomenon={getPhenomenon("consciousness")} />;
}
