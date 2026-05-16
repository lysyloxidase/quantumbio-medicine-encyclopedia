import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";

export default function QuantumDrugDesignPage() {
  return <PhenomenonArticle phenomenon={getPhenomenon("quantum-drug-design")} />;
}
