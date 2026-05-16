import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";
import OpenSystemsContent from "@/content/foundations/open-systems.mdx";

export default function OpenSystemsPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("open-systems")}>
      <OpenSystemsContent />
    </PhenomenonArticle>
  );
}
