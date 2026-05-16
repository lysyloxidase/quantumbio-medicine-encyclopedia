import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { KIECalculator } from "@/components/interactive/KIECalculator";
import { DrugCard } from "@/components/medical/DrugCard";
import { getPhenomenon } from "@/lib/data";

export default function DeuteratedDrugsPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("deuterated-drugs")}>
      <DrugCard clinicalUse="Huntington chorea and tardive dyskinesia" mechanism="C-D bonds can slow selected metabolic cleavage steps." name="Deutetrabenazine" />
      <KIECalculator />
    </PhenomenonArticle>
  );
}
