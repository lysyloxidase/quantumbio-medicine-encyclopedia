"use client";

import { useMemo, useState } from "react";

export function ConicalIntersection() {
  const [coordinate, setCoordinate] = useState(0.45);
  const energies = useMemo(() => {
    const upper = 0.4 + Math.abs(coordinate - 0.5) * 1.4;
    const lower = 0.15 + (coordinate - 0.5) ** 2 * 2.2;
    return { upper, lower };
  }, [coordinate]);

  return (
    <section className="viz-panel">
      <p className="eyebrow">Conical intersection</p>
      <div className="viz-stage">
        <svg aria-label="Conical intersection energy surfaces" viewBox="0 0 100 100" width="100%" height="260">
          <path d="M8 78 C28 28, 42 24, 50 50 C58 76, 72 72, 92 22" fill="none" stroke="rgba(139,92,246,0.9)" strokeWidth="2.5" />
          <path d="M8 28 C28 78, 42 76, 50 50 C58 24, 72 28, 92 78" fill="none" stroke="rgba(6,182,212,0.9)" strokeWidth="2.5" />
          <circle cx={8 + coordinate * 84} cy={70 - energies.lower * 34} fill="var(--emerald-500)" r="3.5" />
          <circle cx="50" cy="50" fill="var(--red-500)" r="2.5" />
        </svg>
      </div>
      <label>
        Reaction coordinate
        <input max="1" min="0" onChange={(event) => setCoordinate(Number(event.target.value))} step="0.01" type="range" value={coordinate} />
      </label>
      <div className="metric-row">
        <span className="metric">
          <strong>{energies.upper.toFixed(2)}</strong>
          S1
        </span>
        <span className="metric">
          <strong>{energies.lower.toFixed(2)}</strong>
          S0
        </span>
      </div>
    </section>
  );
}
