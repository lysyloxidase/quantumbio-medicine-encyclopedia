import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { ENAQTViz } from "@/components/interactive/ENAQTViz";
import { getPhenomenon } from "@/lib/data";
import EnaqtContent from "@/content/foundations/enaqt.mdx";

export default function EnaqtPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("enaqt")}>
      <EnaqtContent />
      <ENAQTViz />
    </PhenomenonArticle>
  );
}
