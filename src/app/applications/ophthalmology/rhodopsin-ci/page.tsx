import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { ConicalIntersection } from "@/components/interactive/ConicalIntersection";
import { getPhenomenon } from "@/lib/data";

export default function RhodopsinCiPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("rhodopsin-ci")}>
      <ConicalIntersection />
    </PhenomenonArticle>
  );
}
