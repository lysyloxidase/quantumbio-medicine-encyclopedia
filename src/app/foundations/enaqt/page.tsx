import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";

export default function EnaqtPage() {
  return <PhenomenonArticle phenomenon={getPhenomenon("enaqt")} />;
}
