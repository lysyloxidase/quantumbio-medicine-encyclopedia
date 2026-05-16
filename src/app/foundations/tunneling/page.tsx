import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";
import TunnelingContent from "@/content/foundations/tunneling.mdx";

export default function TunnelingPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("tunneling")}>
      <TunnelingContent />
    </PhenomenonArticle>
  );
}
