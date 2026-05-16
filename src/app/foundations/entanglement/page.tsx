import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";

export default function EntanglementPage() {
  return <PhenomenonArticle phenomenon={getPhenomenon("entanglement")} />;
}
