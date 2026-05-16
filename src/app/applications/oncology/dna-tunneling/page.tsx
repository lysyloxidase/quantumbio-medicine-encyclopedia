import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { DNAProtonTransferViz } from "@/components/interactive/DNAProtonTransferViz";
import { getPhenomenon } from "@/lib/data";
import DnaTunnelingContent from "@/content/applications/oncology/dna-tunneling.mdx";

export default function DnaTunnelingPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("dna-tunneling")}>
      <DnaTunnelingContent />
      <DNAProtonTransferViz />
    </PhenomenonArticle>
  );
}
