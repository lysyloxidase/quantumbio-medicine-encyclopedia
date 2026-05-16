"use client";

import { useMemo, useState } from "react";

export function SingletOxygenYield() {
  const [tripletYield, setTripletYield] = useState(0.62);
  const [oxygen, setOxygen] = useState(0.75);
  const [quench, setQuench] = useState(0.2);
  const phi = useMemo(() => tripletYield * oxygen * (1 - quench), [oxygen, quench, tripletYield]);

  return (
    <section className="viz-panel">
      <p className="eyebrow">Singlet oxygen yield</p>
      <div className="metric-row">
        <span className="metric">
          <strong>{phi.toFixed(2)}</strong>
          Phi delta
        </span>
      </div>
      <div className="control-grid">
        <label>
          Triplet yield
          <input max="1" min="0" onChange={(event) => setTripletYield(Number(event.target.value))} step="0.01" type="range" value={tripletYield} />
        </label>
        <label>
          Oxygen
          <input max="1" min="0" onChange={(event) => setOxygen(Number(event.target.value))} step="0.01" type="range" value={oxygen} />
        </label>
        <label>
          Quenching
          <input max="0.9" min="0" onChange={(event) => setQuench(Number(event.target.value))} step="0.01" type="range" value={quench} />
        </label>
      </div>
    </section>
  );
}
