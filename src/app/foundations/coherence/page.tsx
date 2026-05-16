import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { BlochSphereDephasing } from "@/components/interactive/BlochSphereDephasing";
import { getPhenomenon } from "@/lib/data";
import CoherenceContent from "@/content/foundations/coherence.mdx";

export default function CoherencePage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("coherence")}>
      <CoherenceContent />
      <BlochSphereDephasing />
    </PhenomenonArticle>
  );
}
