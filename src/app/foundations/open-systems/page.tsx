import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";

export default function OpenSystemsPage() {
  return <PhenomenonArticle phenomenon={getPhenomenon("open-systems")} />;
}
