import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";
import DecoherenceContent from "@/content/foundations/decoherence.mdx";

export default function DecoherencePage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("decoherence")}>
      <DecoherenceContent />
    </PhenomenonArticle>
  );
}
