import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { MarcusRateCalc } from "@/components/interactive/MarcusRateCalc";
import { getPhenomenon } from "@/lib/data";
import CardiologyContent from "@/content/applications/cardiology.mdx";

export default function CardiologyPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("cardiology")}>
      <CardiologyContent />
      <MarcusRateCalc />
    </PhenomenonArticle>
  );
}
