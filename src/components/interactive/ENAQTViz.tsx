"use client";

import { useMemo, useState } from "react";

function efficiency(gamma: number) {
  if (gamma <= 0) {
    return 0.08;
  }

  const escape = gamma / (gamma + 65);
  const zeno = Math.exp(-gamma / 720);
  return Math.max(0.02, escape * zeno);
}

export function ENAQTViz() {
  const [gamma, setGamma] = useState(100);
  const points = useMemo(() => Array.from({ length: 101 }, (_, index) => {
    const currentGamma = index * 10;
    return { gamma: currentGamma, eta: efficiency(currentGamma) };
  }), []);
  const optimal = useMemo(() => points.reduce((best, point) => (point.eta > best.eta ? point : best), points[0]), [points]);
  const eta = efficiency(gamma);
  const path = points
    .map((point) => {
      const x = 8 + (point.gamma / 1000) * 84;
      const y = 88 - point.eta * 88;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");

  return (
    <section className="viz-panel">
      <p className="eyebrow">ENAQT 7-site network</p>
      <div className="viz-stage">
        <svg aria-label="ENAQT efficiency versus dephasing gamma for a 7-site FMO-inspired network" viewBox="0 0 100 100" width="100%" height="280">
          {[0, 1, 2, 3, 4, 5, 6].map((site) => {
            const angle = (site / 7) * Math.PI * 2 - Math.PI / 2;
            const x = 22 + Math.cos(angle) * 11;
            const y = 28 + Math.sin(angle) * 11;
            return <circle cx={x} cy={y} fill="rgba(139,92,246,0.22)" key={site} r="3.2" stroke="rgba(139,92,246,0.9)" />;
          })}
          <text fill="#cbd5e1" fontSize="4" x="8" y="48">
            7-site FMO-inspired network
          </text>
          <line stroke="rgba(148,163,184,0.25)" x1="8" x2="92" y1="88" y2="88" />
          <line stroke="rgba(148,163,184,0.25)" x1="8" x2="8" y1="22" y2="88" />
          <polyline fill="none" points={path} stroke="rgba(6,182,212,0.95)" strokeWidth="2" />
          <circle cx={8 + (gamma / 1000) * 84} cy={88 - eta * 88} fill="var(--emerald-500)" r="3.5" />
          <line stroke="rgba(245,158,11,0.9)" strokeDasharray="3 3" x1={8 + (optimal.gamma / 1000) * 84} x2={8 + (optimal.gamma / 1000) * 84} y1="20" y2="90" />
          <text fill="#fbbf24" fontSize="4" x={Math.min(76, 10 + (optimal.gamma / 1000) * 84)} y="18">
            gamma_opt
          </text>
        </svg>
      </div>
      <label>
        Dephasing gamma cm^-1
        <input aria-label="Dephasing gamma cm^-1" max="1000" min="0" onChange={(event) => setGamma(Number(event.target.value))} step="10" type="range" value={gamma} />
      </label>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="enaqt-efficiency">{eta.toFixed(3)}</strong>
          efficiency eta
        </span>
        <span className="metric">
          <strong>{Math.round(optimal.gamma)} cm^-1</strong>
          gamma_opt
        </span>
      </div>
    </section>
  );
}
