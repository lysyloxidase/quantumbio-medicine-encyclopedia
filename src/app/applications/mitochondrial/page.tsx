import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { MarcusRateCalc } from "@/components/interactive/MarcusRateCalc";
import { getPhenomenon } from "@/lib/data";

export default function MitochondrialPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("mitochondrial")}>
      <MarcusRateCalc />
    </PhenomenonArticle>
  );
}
