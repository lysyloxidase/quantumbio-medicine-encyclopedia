"use client";

import { useMemo, useState } from "react";

export function WKBTunnelingViz() {
  const [barrierEv, setBarrierEv] = useState(0.45);
  const [widthAngstrom, setWidthAngstrom] = useState(1.2);
  const [massFactor, setMassFactor] = useState(1);
  const transmission = useMemo(() => {
    const exponent = -2.05 * widthAngstrom * Math.sqrt(Math.max(barrierEv, 0.01) * massFactor);
    return Math.exp(exponent);
  }, [barrierEv, massFactor, widthAngstrom]);

  const wavePath = Array.from({ length: 80 }, (_, index) => {
    const x = (index / 79) * 100;
    const damping = x > 40 && x < 64 ? Math.exp(-(x - 40) / (16 / massFactor)) : x >= 64 ? transmission * 6 : 1;
    const y = 50 - Math.sin(index * 0.42) * 22 * damping;
    return `${x},${y}`;
  }).join(" ");

  return (
    <section className="viz-panel">
      <p className="eyebrow">WKB tunneling</p>
      <div className="viz-stage">
        <svg aria-label="WKB barrier and wavefunction" viewBox="0 0 100 100" width="100%" height="260">
          <rect x="40" y={18 + (1 - barrierEv) * 18} width={24 + widthAngstrom * 6} height={64} fill="rgba(239,68,68,0.24)" stroke="rgba(239,68,68,0.7)" />
          <polyline fill="none" points={wavePath} stroke="rgba(6,182,212,0.95)" strokeWidth="2" />
          <line x1="0" x2="100" y1="50" y2="50" stroke="rgba(148,163,184,0.24)" />
        </svg>
      </div>
      <div className="control-grid">
        <label>
          Barrier eV
          <input max="1.5" min="0.05" onChange={(event) => setBarrierEv(Number(event.target.value))} step="0.05" type="range" value={barrierEv} />
        </label>
        <label>
          Width A
          <input max="3" min="0.4" onChange={(event) => setWidthAngstrom(Number(event.target.value))} step="0.1" type="range" value={widthAngstrom} />
        </label>
        <label>
          Mass factor
          <input max="3" min="1" onChange={(event) => setMassFactor(Number(event.target.value))} step="0.1" type="range" value={massFactor} />
        </label>
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong>{transmission.toExponential(2)}</strong>
          Transmission
        </span>
      </div>
    </section>
  );
}
