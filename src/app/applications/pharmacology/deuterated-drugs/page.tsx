import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { DeuteratedDrugCalculator } from "@/components/interactive/DeuteratedDrugCalculator";
import { DrugCard } from "@/components/medical/DrugCard";
import { getPhenomenon } from "@/lib/data";
import DeuteratedDrugsContent from "@/content/applications/pharmacology/deuterated-drugs.mdx";

export default function DeuteratedDrugsPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("deuterated-drugs")}>
      <DeuteratedDrugsContent />
      <DrugCard clinicalUse="Huntington chorea and tardive dyskinesia" mechanism="C-D bonds can slow selected metabolic cleavage steps." name="Deutetrabenazine" />
      <DeuteratedDrugCalculator />
    </PhenomenonArticle>
  );
}
