import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";
import ConsciousnessContent from "@/content/applications/neurology/consciousness.mdx";

export default function ConsciousnessPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("consciousness")}>
      <ConsciousnessContent />
    </PhenomenonArticle>
  );
}
