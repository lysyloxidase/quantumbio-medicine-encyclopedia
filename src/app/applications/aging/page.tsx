import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { MarcusRateCalc } from "@/components/interactive/MarcusRateCalc";
import { getPhenomenon } from "@/lib/data";

export default function AgingPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("aging")}>
      <MarcusRateCalc />
    </PhenomenonArticle>
  );
}
