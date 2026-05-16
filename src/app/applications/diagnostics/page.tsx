import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { DOSensitivity } from "@/components/charts/DOSensitivity";
import { DiagnosticCard } from "@/components/medical/DiagnosticCard";
import { getPhenomenon } from "@/lib/data";

export default function DiagnosticsPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("diagnostics")}>
      <DiagnosticCard clinicalSignal="Spin precession, fluorescence lifetime, or magnetic-field shift." modality="MRI, OPM-MEG, and NV sensing" quantumBasis="Quantum measurement converts spin or optical state into a diagnostic signal." />
      <DOSensitivity />
    </PhenomenonArticle>
  );
}
