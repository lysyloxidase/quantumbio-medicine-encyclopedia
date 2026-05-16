"use client";

import { useMemo, useState } from "react";

export function BNCTReactionViz() {
  const [boron, setBoron] = useState(30);
  const [flux, setFlux] = useState(1.2);
  const captureRate = useMemo(() => boron * flux * 3.837, [boron, flux]);

  return (
    <section className="viz-panel">
      <p className="eyebrow">BNCT reaction</p>
      <div className="viz-stage">
        <svg aria-label="Boron neutron capture reaction" viewBox="0 0 100 100" width="100%" height="260">
          <circle cx="50" cy="50" fill="rgba(6,182,212,0.22)" r="14" stroke="rgba(6,182,212,0.9)" />
          <text fill="#e2e8f0" fontSize="6" textAnchor="middle" x="50" y="52">
            10B
          </text>
          <line stroke="rgba(226,232,240,0.8)" strokeWidth="2" x1="10" x2="36" y1="50" y2="50" />
          <line stroke="rgba(16,185,129,0.9)" strokeWidth="2" x1="58" x2="88" y1="45" y2="24" />
          <line stroke="rgba(239,68,68,0.9)" strokeWidth="2" x1="58" x2="88" y1="55" y2="76" />
          <text fill="#cbd5e1" fontSize="5" x="12" y="44">
            n
          </text>
          <text fill="#cbd5e1" fontSize="5" x="82" y="20">
            alpha
          </text>
          <text fill="#cbd5e1" fontSize="5" x="82" y="84">
            7Li
          </text>
        </svg>
      </div>
      <div className="control-grid">
        <label>
          Boron ppm
          <input max="80" min="5" onChange={(event) => setBoron(Number(event.target.value))} step="1" type="range" value={boron} />
        </label>
        <label>
          Flux scale
          <input max="3" min="0.2" onChange={(event) => setFlux(Number(event.target.value))} step="0.1" type="range" value={flux} />
        </label>
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong>{captureRate.toFixed(1)}</strong>
          relative captures
        </span>
      </div>
    </section>
  );
}
