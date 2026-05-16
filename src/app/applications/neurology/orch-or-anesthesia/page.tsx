import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";
import OrchOrAnesthesiaContent from "@/content/applications/neurology/orch-or-anesthesia.mdx";

export default function OrchOrAnesthesiaPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("orch-or-anesthesia")}>
      <OrchOrAnesthesiaContent />
    </PhenomenonArticle>
  );
}
