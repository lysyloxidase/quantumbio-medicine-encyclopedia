import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { KIECalculator } from "@/components/interactive/KIECalculator";
import { getPhenomenon } from "@/lib/data";
import Cyp450TunnelingContent from "@/content/applications/pharmacology/cyp450-tunneling.mdx";

export default function Cyp450TunnelingPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("cyp450-tunneling")}>
      <Cyp450TunnelingContent />
      <KIECalculator />
    </PhenomenonArticle>
  );
}
