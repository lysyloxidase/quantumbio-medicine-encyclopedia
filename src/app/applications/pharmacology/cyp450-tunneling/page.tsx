import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { KIECalculator } from "@/components/interactive/KIECalculator";
import { getPhenomenon } from "@/lib/data";

export default function Cyp450TunnelingPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("cyp450-tunneling")}>
      <KIECalculator />
    </PhenomenonArticle>
  );
}
