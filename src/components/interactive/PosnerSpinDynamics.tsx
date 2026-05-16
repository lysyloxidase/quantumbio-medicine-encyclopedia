"use client";

import { useMemo, useState } from "react";

export function PosnerSpinDynamics() {
  const [coupling, setCoupling] = useState(0.7);
  const [time, setTime] = useState(40);
  const coherence = useMemo(() => Math.exp(-time / 110) * Math.abs(Math.cos(coupling * time * 0.08)), [coupling, time]);

  return (
    <section className="viz-panel">
      <p className="eyebrow">Posner spin dynamics</p>
      <div className="metric-row">
        <span className="metric">
          <strong>{coherence.toFixed(3)}</strong>
          relative coherence
        </span>
      </div>
      <div className="control-grid">
        <label>
          Coupling
          <input max="2" min="0.1" onChange={(event) => setCoupling(Number(event.target.value))} step="0.1" type="range" value={coupling} />
        </label>
        <label>
          Time
          <input max="180" min="0" onChange={(event) => setTime(Number(event.target.value))} step="1" type="range" value={time} />
        </label>
      </div>
    </section>
  );
}
