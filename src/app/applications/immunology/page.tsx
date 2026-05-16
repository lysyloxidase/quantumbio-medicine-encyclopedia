import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { ROSPartitioningViz } from "@/components/interactive/ROSPartitioningViz";
import { getPhenomenon } from "@/lib/data";
import ImmunologyContent from "@/content/applications/immunology.mdx";

export default function ImmunologyPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("immunology")}>
      <ImmunologyContent />
      <ROSPartitioningViz />
    </PhenomenonArticle>
  );
}
