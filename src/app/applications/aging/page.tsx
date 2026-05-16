import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { MarcusRateCalc } from "@/components/interactive/MarcusRateCalc";
import { getPhenomenon } from "@/lib/data";
import AgingContent from "@/content/applications/aging.mdx";

export default function AgingPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("aging")}>
      <AgingContent />
      <MarcusRateCalc />
    </PhenomenonArticle>
  );
}
