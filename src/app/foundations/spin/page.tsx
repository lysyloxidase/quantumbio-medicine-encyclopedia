import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { HyperfineCompass } from "@/components/interactive/HyperfineCompass";
import { getPhenomenon } from "@/lib/data";
import SpinContent from "@/content/foundations/spin.mdx";

export default function SpinPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("spin")}>
      <SpinContent />
      <HyperfineCompass />
    </PhenomenonArticle>
  );
}
