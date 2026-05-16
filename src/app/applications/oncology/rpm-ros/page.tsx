import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { ROSPartitioningViz } from "@/components/interactive/ROSPartitioningViz";
import { getPhenomenon } from "@/lib/data";
import RpmRosContent from "@/content/applications/oncology/rpm-ros.mdx";

export default function RpmRosPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("rpm-ros")}>
      <RpmRosContent />
      <ROSPartitioningViz />
    </PhenomenonArticle>
  );
}
