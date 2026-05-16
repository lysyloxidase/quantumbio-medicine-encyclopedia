import { PhenomenonArticle } from "@/components/content/PhenomenonArticle";
import { DiagnosticComparisonViz } from "@/components/charts/DiagnosticComparisonViz";
import { DiagnosticCard } from "@/components/medical/DiagnosticCard";
import { getPhenomenon } from "@/lib/data";
import DiagnosticsContent from "@/content/applications/diagnostics.mdx";

export default function DiagnosticsPage() {
  return (
    <PhenomenonArticle phenomenon={getPhenomenon("diagnostics")}>
      <DiagnosticsContent />
      <DiagnosticCard clinicalSignal="Spin precession, fluorescence lifetime, or magnetic-field shift." modality="MRI, OPM-MEG, and NV sensing" quantumBasis="Quantum measurement converts spin or optical state into a diagnostic signal." />
      <DiagnosticComparisonViz />
    </PhenomenonArticle>
  );
}
