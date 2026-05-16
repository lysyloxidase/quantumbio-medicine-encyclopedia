"use client";

import { useMemo, useState } from "react";

export function HyperfineCompass() {
  const [field, setField] = useState(50);
  const [hyperfine, setHyperfine] = useState(1.4);
  const points = useMemo(() => {
    return Array.from({ length: 97 }, (_, index) => {
      const theta = (index / 96) * Math.PI * 2;
      const yieldValue = 0.45 + 0.22 * Math.cos(theta) * Math.exp(-field / 180) + 0.1 * Math.sin(theta * 2 + hyperfine);
      const radius = 20 + yieldValue * 28;
      const x = 50 + Math.cos(theta) * radius;
      const y = 50 + Math.sin(theta) * radius;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    }).join(" ");
  }, [field, hyperfine]);

  return (
    <section className="viz-panel">
      <p className="eyebrow">Hyperfine compass</p>
      <div className="viz-stage">
        <svg aria-label="Polar singlet yield" viewBox="0 0 100 100" width="100%" height="260">
          <circle cx="50" cy="50" fill="none" r="24" stroke="rgba(148,163,184,0.18)" />
          <circle cx="50" cy="50" fill="none" r="42" stroke="rgba(148,163,184,0.18)" />
          <polyline fill="rgba(6,182,212,0.12)" points={points} stroke="rgba(6,182,212,0.95)" strokeWidth="2" />
          <line x1="50" x2="50" y1="5" y2="95" stroke="rgba(148,163,184,0.18)" />
          <line x1="5" x2="95" y1="50" y2="50" stroke="rgba(148,163,184,0.18)" />
        </svg>
      </div>
      <div className="control-grid">
        <label>
          Field microtesla
          <input max="200" min="0" onChange={(event) => setField(Number(event.target.value))} type="range" value={field} />
        </label>
        <label>
          Hyperfine MHz
          <input max="4" min="0.1" onChange={(event) => setHyperfine(Number(event.target.value))} step="0.1" type="range" value={hyperfine} />
        </label>
      </div>
    </section>
  );
}
