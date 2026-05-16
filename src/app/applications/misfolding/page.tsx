import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";
import MisfoldingContent from "@/content/applications/misfolding.mdx";

export default function MisfoldingPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("misfolding")}>
      <MisfoldingContent />
    </PhenomenonArticle>
  );
}
