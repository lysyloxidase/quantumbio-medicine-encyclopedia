import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { ROSPartitioningViz } from "@/components/interactive/ROSPartitioningViz";
import { getPhenomenon } from "@/lib/data";

export default function RpmRosPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("rpm-ros")}>
      <ROSPartitioningViz />
    </PhenomenonArticle>
  );
}
