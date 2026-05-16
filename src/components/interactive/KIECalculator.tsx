"use client";

import { useMemo, useState } from "react";

export function KIECalculator() {
  const [temperature, setTemperature] = useState(310);
  const [barrier, setBarrier] = useState(0.35);
  const ratios = useMemo(() => {
    const thermal = 8.617e-5 * temperature;
    const hOverD = Math.exp((barrier * 0.18) / thermal);
    const hOverT = Math.exp((barrier * 0.27) / thermal);
    return { hOverD, hOverT };
  }, [barrier, temperature]);

  return (
    <section className="viz-panel">
      <p className="eyebrow">Kinetic isotope effect</p>
      <div className="metric-row">
        <span className="metric">
          <strong>{ratios.hOverD.toFixed(2)}</strong>
          kH / kD
        </span>
        <span className="metric">
          <strong>{ratios.hOverT.toFixed(2)}</strong>
          kH / kT
        </span>
      </div>
      <div className="control-grid">
        <label>
          Temperature K
          <input max="330" min="280" onChange={(event) => setTemperature(Number(event.target.value))} step="1" type="range" value={temperature} />
        </label>
        <label>
          Barrier eV
          <input max="0.8" min="0.05" onChange={(event) => setBarrier(Number(event.target.value))} step="0.01" type="range" value={barrier} />
        </label>
      </div>
    </section>
  );
}
