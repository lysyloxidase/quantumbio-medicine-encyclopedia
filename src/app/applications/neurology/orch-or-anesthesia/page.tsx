import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";

export default function OrchOrAnesthesiaPage() {
  return <PhenomenonArticle phenomenon={getPhenomenon("orch-or-anesthesia")} />;
}
