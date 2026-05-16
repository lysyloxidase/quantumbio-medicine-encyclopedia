import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { WKBTunnelingViz } from "@/components/interactive/WKBTunnelingViz";
import { getPhenomenon } from "@/lib/data";

export default function DnaTunnelingPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("dna-tunneling")}>
      <WKBTunnelingViz />
    </PhenomenonArticle>
  );
}
