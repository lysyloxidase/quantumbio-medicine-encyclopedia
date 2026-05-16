import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";
import EntanglementContent from "@/content/foundations/entanglement.mdx";

export default function EntanglementPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("entanglement")}>
      <EntanglementContent />
    </PhenomenonArticle>
  );
}
