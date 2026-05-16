import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { ROSPartitioningViz } from "@/components/interactive/ROSPartitioningViz";
import { getPhenomenon } from "@/lib/data";

export default function ImmunologyPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("immunology")}>
      <ROSPartitioningViz />
    </PhenomenonArticle>
  );
}
