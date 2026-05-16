import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { MarcusRateCalc } from "@/components/interactive/MarcusRateCalc";
import { getPhenomenon } from "@/lib/data";
import MitochondrialContent from "@/content/applications/mitochondrial.mdx";

export default function MitochondrialPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("mitochondrial")}>
      <MitochondrialContent />
      <MarcusRateCalc />
    </PhenomenonArticle>
  );
}
