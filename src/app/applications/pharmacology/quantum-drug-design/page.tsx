import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";
import QuantumDrugDesignContent from "@/content/applications/pharmacology/quantum-drug-design.mdx";

export default function QuantumDrugDesignPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("quantum-drug-design")}>
      <QuantumDrugDesignContent />
    </PhenomenonArticle>
  );
}
