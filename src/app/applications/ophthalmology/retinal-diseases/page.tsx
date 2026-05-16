import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";
import RetinalDiseasesContent from "@/content/applications/ophthalmology/retinal-diseases.mdx";

export default function RetinalDiseasesPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("retinal-diseases")}>
      <RetinalDiseasesContent />
    </PhenomenonArticle>
  );
}
