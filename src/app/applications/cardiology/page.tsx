import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { MarcusRateCalc } from "@/components/interactive/MarcusRateCalc";
import { getPhenomenon } from "@/lib/data";

export default function CardiologyPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("cardiology")}>
      <MarcusRateCalc />
    </PhenomenonArticle>
  );
}
