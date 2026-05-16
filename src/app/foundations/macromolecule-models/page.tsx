import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { MolViewer } from "@/components/interactive/MolViewer";
import { getPhenomenon } from "@/lib/data";

export default function MacromoleculeModelsPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("macromolecule-models")}>
      <MolViewer />
    </PhenomenonArticle>
  );
}
