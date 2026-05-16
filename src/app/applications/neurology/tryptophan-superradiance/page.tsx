import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { TryptophanSuperradianceViz } from "@/components/interactive/TryptophanSuperradianceViz";
import { getPhenomenon } from "@/lib/data";
import TryptophanSuperradianceContent from "@/content/applications/neurology/tryptophan-superradiance.mdx";

export default function TryptophanSuperradiancePage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("tryptophan-superradiance")}>
      <TryptophanSuperradianceContent />
      <TryptophanSuperradianceViz />
    </PhenomenonArticle>
  );
}
