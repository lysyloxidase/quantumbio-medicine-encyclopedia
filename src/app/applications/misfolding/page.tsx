import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";

export default function MisfoldingPage() {
  return <PhenomenonArticle phenomenon={getPhenomenon("misfolding")} />;
}
