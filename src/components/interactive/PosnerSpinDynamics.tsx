"use client";

import { useMemo, useState } from "react";

type LithiumIsotope = "none" | "li6" | "li7";

const isotopeMeta: Record<LithiumIsotope, { label: string; spin: string; couplingScale: number; decoherenceScale: number }> = {
  none: { label: "No Li+", spin: "31P only", couplingScale: 0.72, decoherenceScale: 0.78 },
  li6: { label: "6Li", spin: "I = 1", couplingScale: 1.02, decoherenceScale: 1.05 },
  li7: { label: "7Li", spin: "I = 3/2", couplingScale: 1.34, decoherenceScale: 1.24 }
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function PosnerSpinDynamics() {
  const [isotope, setIsotope] = useState<LithiumIsotope>("li6");
  const [coupling, setCoupling] = useState(0.8);
  const [bathCoupling, setBathCoupling] = useState(0.42);
  const [time, setTime] = useState(48);

  const dynamics = useMemo(() => {
    const meta = isotopeMeta[isotope];
    const isotopeSpin = isotope === "li7" ? 1.5 : isotope === "li6" ? 1 : 0;
    const spinMixing = coupling * meta.couplingScale * (1 + isotopeSpin * 0.36);
    const oscillation = Math.sin(time * spinMixing * 0.055) ** 2;
    const revival = Math.cos(time * (0.018 + isotopeSpin * 0.006)) ** 2;
    const entropy = clamp(0.18 + oscillation * 0.56 + isotopeSpin * 0.12 * (1 - revival), 0, 1.28);
    const coherence = clamp(Math.exp((-time / 145) * meta.decoherenceScale * (1 + bathCoupling)) * (0.38 + 0.62 * revival), 0, 1);
    const decoherence = clamp(1 - coherence, 0, 1);

    return { coherence, decoherence, entropy, meta };
  }, [bathCoupling, coupling, isotope, time]);

  const cageNodes = [
    { x: 50, y: 18 },
    { x: 76, y: 35 },
    { x: 76, y: 66 },
    { x: 50, y: 82 },
    { x: 24, y: 66 },
    { x: 24, y: 35 }
  ];

  return (
    <section className="viz-panel">
      <p className="eyebrow">Posner spin dynamics</p>
      <div className="viz-stage">
        <svg aria-label="Six phosphorus nuclear spins in a Posner cage with lithium isotope perturbation" height="300" viewBox="0 0 100 100" width="100%">
          <polygon fill="rgba(6,182,212,0.08)" points={cageNodes.map((node) => `${node.x},${node.y}`).join(" ")} stroke="rgba(6,182,212,0.42)" strokeWidth="1.2" />
          {cageNodes.map((node, index) => (
            <g key={`${node.x}-${node.y}`}>
              <line stroke="rgba(148,163,184,0.25)" strokeWidth="0.8" x1="50" x2={node.x} y1="50" y2={node.y} />
              <circle cx={node.x} cy={node.y} fill="rgba(139,92,246,0.88)" r="5.2" />
              <text fill="#f8fafc" fontSize="4.2" fontWeight="700" textAnchor="middle" x={node.x} y={node.y + 1.4}>
                P{index + 1}
              </text>
            </g>
          ))}
          <circle cx="50" cy="50" fill={isotope === "none" ? "rgba(148,163,184,0.55)" : "rgba(245,158,11,0.9)"} r={isotope === "li7" ? 10 : isotope === "li6" ? 8 : 6} />
          <text fill="#020617" fontSize="4.2" fontWeight="900" textAnchor="middle" x="50" y="51.4">
            {isotope === "none" ? "Ca" : dynamics.meta.label}
          </text>
          <path d="M18 92 C 31 78, 43 88, 53 72 S 76 58, 84 36" fill="none" stroke="rgba(16,185,129,0.8)" strokeWidth="1.8" />
          <circle cx={18 + dynamics.entropy * 50} cy={92 - dynamics.entropy * 42} fill="var(--emerald-500)" r="3.2" />
          <text fill="#cbd5e1" fontSize="4" x="12" y="12">
            isotope-dependent entropy evolution
          </text>
        </svg>
      </div>
      <div className="pill-row" role="group" aria-label="Lithium isotope">
        {(Object.keys(isotopeMeta) as LithiumIsotope[]).map((key) => (
          <button aria-pressed={isotope === key} className={`filter-button ${isotope === key ? "active" : ""}`} key={key} onClick={() => setIsotope(key)} type="button">
            {isotopeMeta[key].label}
          </button>
        ))}
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="posner-entropy">{dynamics.entropy.toFixed(3)}</strong>
          entanglement entropy proxy
        </span>
        <span className="metric">
          <strong data-testid="posner-coherence">{dynamics.coherence.toFixed(3)}</strong>
          relative coherence
        </span>
        <span className="metric">
          <strong data-testid="posner-isotope">{dynamics.meta.spin}</strong>
          lithium spin state
        </span>
        <span className="metric">
          <strong>{dynamics.decoherence.toFixed(3)}</strong>
          decoherence
        </span>
      </div>
      <div className="control-grid">
        <label>
          P-P coupling
          <input aria-label="P-P coupling" max="2" min="0.1" onChange={(event) => setCoupling(Number(event.target.value))} step="0.1" type="range" value={coupling} />
        </label>
        <label>
          Bath coupling
          <input aria-label="Bath coupling" max="1" min="0" onChange={(event) => setBathCoupling(Number(event.target.value))} step="0.01" type="range" value={bathCoupling} />
        </label>
        <label>
          Time microseconds
          <input aria-label="Time microseconds" max="180" min="0" onChange={(event) => setTime(Number(event.target.value))} step="1" type="range" value={time} />
        </label>
      </div>
    </section>
  );
}
