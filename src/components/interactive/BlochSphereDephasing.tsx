"use client";

import { useMemo, useState } from "react";

export function BlochSphereDephasing() {
  const [t2Microseconds, setT2Microseconds] = useState(10);
  const [elapsedMicroseconds, setElapsedMicroseconds] = useState(4);

  const coherence = useMemo(() => Math.exp(-elapsedMicroseconds / Math.max(t2Microseconds, 0.1)), [elapsedMicroseconds, t2Microseconds]);
  const vectorX = 50 + 31 * coherence;
  const vectorY = 50 - 18 * coherence;

  return (
    <section className="viz-panel">
      <p className="eyebrow">Bloch dephasing</p>
      <div className="viz-stage">
        <svg aria-label="Bloch sphere dephasing with T2 slider" viewBox="0 0 100 100" width="100%" height="280">
          <circle cx="50" cy="50" fill="rgba(6,182,212,0.08)" r="34" stroke="rgba(6,182,212,0.72)" strokeWidth="1.5" />
          <ellipse cx="50" cy="50" fill="none" rx="34" ry="10" stroke="rgba(148,163,184,0.25)" />
          <line stroke="rgba(148,163,184,0.35)" x1="50" x2="50" y1="16" y2="84" />
          <line stroke="rgba(148,163,184,0.35)" x1="16" x2="84" y1="50" y2="50" />
          <line stroke="rgba(16,185,129,0.95)" strokeLinecap="round" strokeWidth="3" x1="50" x2={vectorX} y1="50" y2={vectorY} />
          <circle cx={vectorX} cy={vectorY} fill="var(--emerald-500)" r="4" />
          <text fill="#cbd5e1" fontSize="4" x="7" y="12">
            rho_ij decays as exp(-t/T2)
          </text>
        </svg>
      </div>
      <div className="control-grid">
        <label>
          T2 coherence time microseconds
          <input aria-label="T2 coherence time microseconds" max="100" min="0.1" onChange={(event) => setT2Microseconds(Number(event.target.value))} step="0.1" type="range" value={t2Microseconds} />
        </label>
        <label>
          Elapsed time microseconds
          <input aria-label="Elapsed time microseconds" max="100" min="0" onChange={(event) => setElapsedMicroseconds(Number(event.target.value))} step="0.1" type="range" value={elapsedMicroseconds} />
        </label>
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="bloch-coherence">{coherence.toFixed(3)}</strong>
          Remaining coherence
        </span>
      </div>
    </section>
  );
}
