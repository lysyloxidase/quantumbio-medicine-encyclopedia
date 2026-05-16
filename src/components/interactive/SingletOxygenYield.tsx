"use client";

import { useMemo, useState } from "react";

const sensitizers = [
  { name: "PpIX", phi: 0.56 },
  { name: "Porfimer", phi: 0.44 },
  { name: "Temoporfin", phi: 0.74 },
  { name: "Talaporfin", phi: 0.48 }
];

export function SingletOxygenYield() {
  const [s1t1GapEv, setS1t1GapEv] = useState(0.35);
  const [spinOrbitCm, setSpinOrbitCm] = useState(120);
  const [ciBarrierEv, setCiBarrierEv] = useState(0.35);
  const [oxygen, setOxygen] = useState(0.85);

  const metrics = useMemo(() => {
    const isc = 1 - Math.exp(-spinOrbitCm / 120);
    const tripletEnergeticGate = 1 / (1 + Math.exp(-(s1t1GapEv - 0.12) * 8));
    const nonRadiativeLoss = Math.exp(-ciBarrierEv / 0.28);
    const phi = Math.min(0.92, isc * tripletEnergeticGate * oxygen * (1 - 0.72 * nonRadiativeLoss));
    return { isc, nonRadiativeLoss, phi };
  }, [ciBarrierEv, oxygen, s1t1GapEv, spinOrbitCm]);

  return (
    <section className="viz-panel">
      <p className="eyebrow">Singlet oxygen yield</p>
      <div className="viz-stage">
        <svg aria-label="PDT energy diagram with conical intersection barrier" viewBox="0 0 100 100" width="100%" height="300">
          <line stroke="rgba(148,163,184,0.35)" x1="16" x2="42" y1="78" y2="78" />
          <line stroke="rgba(6,182,212,0.9)" x1="16" x2="42" y1="33" y2="33" />
          <line stroke="rgba(139,92,246,0.9)" x1="58" x2="84" y1={62 - s1t1GapEv * 30} y2={62 - s1t1GapEv * 30} />
          <path d={`M42 33 C52 ${30 - ciBarrierEv * 22}, 58 42, 66 66`} fill="none" stroke="rgba(239,68,68,0.82)" strokeDasharray="3 3" strokeWidth="2" />
          <path d="M42 33 C50 44, 54 50, 58 54" fill="none" stroke="rgba(16,185,129,0.9)" strokeWidth="2" />
          <text fill="#cbd5e1" fontSize="5" x="20" y="86">
            S0
          </text>
          <text fill="#cbd5e1" fontSize="5" x="20" y="29">
            S1
          </text>
          <text fill="#cbd5e1" fontSize="5" x="65" y={58 - s1t1GapEv * 30}>
            T1
          </text>
          <text fill="#f87171" fontSize="4" x="57" y="24">
            CI loss barrier
          </text>
          <text fill="#fbbf24" fontSize="4" x="58" y="88">
            T1 above O2 1Delta_g: 0.98 eV
          </text>
        </svg>
      </div>
      <div className="control-grid">
        <label>
          S1-T1 gap eV
          <input aria-label="S1-T1 gap eV" max="0.8" min="0.02" onChange={(event) => setS1t1GapEv(Number(event.target.value))} step="0.01" type="range" value={s1t1GapEv} />
        </label>
        <label>
          Spin-orbit coupling cm^-1
          <input aria-label="Spin-orbit coupling cm^-1" max="400" min="5" onChange={(event) => setSpinOrbitCm(Number(event.target.value))} step="5" type="range" value={spinOrbitCm} />
        </label>
        <label>
          CI barrier eV
          <input aria-label="CI barrier eV" max="1" min="0" onChange={(event) => setCiBarrierEv(Number(event.target.value))} step="0.01" type="range" value={ciBarrierEv} />
        </label>
        <label>
          Oxygen availability
          <input aria-label="Oxygen availability" max="1" min="0.05" onChange={(event) => setOxygen(Number(event.target.value))} step="0.01" type="range" value={oxygen} />
        </label>
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="pdt-phi">{metrics.phi.toFixed(2)}</strong>
          Phi delta
        </span>
        <span className="metric">
          <strong data-testid="pdt-loss">{metrics.nonRadiativeLoss.toFixed(2)}</strong>
          non-radiative loss
        </span>
        {sensitizers.map((sensitizer) => (
          <span className="metric" key={sensitizer.name}>
            <strong>{sensitizer.phi.toFixed(2)}</strong>
            {sensitizer.name}
          </span>
        ))}
      </div>
    </section>
  );
}

export const SingletOxygenYieldViz = SingletOxygenYield;
