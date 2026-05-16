import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";

export default function RetinalDiseasesPage() {
  return <PhenomenonArticle phenomenon={getPhenomenon("retinal-diseases")} />;
}
