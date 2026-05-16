import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { ConicalIntersection } from "@/components/interactive/ConicalIntersection";
import { getPhenomenon } from "@/lib/data";
import RhodopsinCiContent from "@/content/applications/ophthalmology/rhodopsin-ci.mdx";

export default function RhodopsinCiPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("rhodopsin-ci")}>
      <RhodopsinCiContent />
      <ConicalIntersection />
    </PhenomenonArticle>
  );
}
