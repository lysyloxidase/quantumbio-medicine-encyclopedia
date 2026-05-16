import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { HyperfineCompass } from "@/components/interactive/HyperfineCompass";
import { getPhenomenon } from "@/lib/data";

export default function SpinPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("spin")}>
      <HyperfineCompass />
    </PhenomenonArticle>
  );
}
