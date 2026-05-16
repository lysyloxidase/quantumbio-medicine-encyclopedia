"use client";

import { useMemo, useState } from "react";

export function MarcusRateCalc() {
  const [deltaG, setDeltaG] = useState(-0.2);
  const [lambda, setLambda] = useState(0.7);
  const [distance, setDistance] = useState(12);

  const rate = useMemo(() => {
    const beta = 1.15;
    const thermal = 0.0267;
    return 1e13 * Math.exp(-beta * distance) * Math.exp(-((deltaG + lambda) ** 2) / (4 * lambda * thermal));
  }, [deltaG, distance, lambda]);

  return (
    <section className="viz-panel">
      <p className="eyebrow">Marcus electron-transfer rate</p>
      <div className="metric-row">
        <span className="metric">
          <strong>{rate.toExponential(2)}</strong>
          s^-1
        </span>
      </div>
      <div className="control-grid">
        <label>
          Delta G eV
          <input max="0.5" min="-1.2" onChange={(event) => setDeltaG(Number(event.target.value))} step="0.05" type="range" value={deltaG} />
        </label>
        <label>
          Lambda eV
          <input max="1.5" min="0.1" onChange={(event) => setLambda(Number(event.target.value))} step="0.05" type="range" value={lambda} />
        </label>
        <label>
          Distance A
          <input max="24" min="4" onChange={(event) => setDistance(Number(event.target.value))} step="1" type="range" value={distance} />
        </label>
      </div>
    </section>
  );
}
