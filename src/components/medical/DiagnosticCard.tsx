interface DiagnosticCardProps {
  modality: string;
  quantumBasis: string;
  clinicalSignal: string;
}

export function DiagnosticCard({ modality, quantumBasis, clinicalSignal }: DiagnosticCardProps) {
  return (
    <article className="medical-card">
      <p className="eyebrow">Diagnostic</p>
      <h3>{modality}</h3>
      <p>{quantumBasis}</p>
      <p>
        <strong>Signal:</strong> {clinicalSignal}
      </p>
    </article>
  );
}
