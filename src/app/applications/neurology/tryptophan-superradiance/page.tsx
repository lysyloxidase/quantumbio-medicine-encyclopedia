import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { getPhenomenon } from "@/lib/data";

export default function TryptophanSuperradiancePage() {
  return <PhenomenonArticle phenomenon={getPhenomenon("tryptophan-superradiance")} />;
}
