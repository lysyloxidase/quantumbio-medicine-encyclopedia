import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { MacromoleculeMethodTable } from "@/components/content/MacromoleculeMethodTable";
import { MolViewer } from "@/components/interactive/MolViewer";
import { getPhenomenon } from "@/lib/data";
import MacromoleculeModelsContent from "@/content/foundations/macromolecule-models.mdx";

export default function MacromoleculeModelsPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("macromolecule-models")}>
      <MacromoleculeModelsContent />
      <MacromoleculeMethodTable />
      <MolViewer />
    </PhenomenonArticle>
  );
}
