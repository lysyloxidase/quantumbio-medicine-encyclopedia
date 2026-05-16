"use client";

import { useMemo, useState } from "react";

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

export function TryptophanSuperradianceViz() {
  const [dipoles, setDipoles] = useState(1000);
  const [alignment, setAlignment] = useState(0.82);
  const [disorder, setDisorder] = useState(0.18);

  const model = useMemo(() => {
    const idealEnhancement = dipoles;
    const effectiveEnhancement = Math.max(1, idealEnhancement * alignment ** 2 * Math.exp(-2.4 * disorder));
    const brightLifetimeFs = 32000000 / effectiveEnhancement;
    const darkLifetimeSeconds = 0.4 + disorder * 28 + Math.log10(dipoles) * 2.2;
    return { brightLifetimeFs, darkLifetimeSeconds, effectiveEnhancement, idealEnhancement };
  }, [alignment, dipoles, disorder]);

  const sampleDipoles = Array.from({ length: 32 }, (_, index) => {
    const angle = index * 0.72;
    const radius = 22 + (index % 4) * 3.4;
    return {
      cx: 50 + Math.cos(angle) * radius,
      cy: 50 + Math.sin(angle) * radius * 0.64,
      phase: (index % 8) * 0.08
    };
  });

  return (
    <section className="viz-panel">
      <p className="eyebrow">Dicke tryptophan superradiance</p>
      <div className="viz-stage">
        <svg aria-label="Animated Dicke enhancement from aligned tryptophan dipoles" height="300" viewBox="0 0 100 100" width="100%">
          <defs>
            <radialGradient id="superradiance-pulse" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(6,182,212,0.7)" />
              <stop offset="58%" stopColor="rgba(139,92,246,0.32)" />
              <stop offset="100%" stopColor="rgba(139,92,246,0)" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" fill="url(#superradiance-pulse)" r="12">
            <animate attributeName="r" dur="1.8s" repeatCount="indefinite" values="12;42;12" />
            <animate attributeName="opacity" dur="1.8s" repeatCount="indefinite" values="0.95;0.1;0.95" />
          </circle>
          <ellipse cx="50" cy="50" fill="none" rx="39" ry="25" stroke="rgba(148,163,184,0.24)" strokeWidth="0.8" />
          <ellipse cx="50" cy="50" fill="none" rx="31" ry="20" stroke="rgba(148,163,184,0.18)" strokeWidth="0.8" />
          {sampleDipoles.map((dipole, index) => (
            <g key={`${dipole.cx}-${dipole.cy}`}>
              <line
                stroke={index % 3 === 0 ? "rgba(16,185,129,0.92)" : "rgba(6,182,212,0.9)"}
                strokeLinecap="round"
                strokeWidth="1.8"
                x1={dipole.cx - 2.2}
                x2={dipole.cx + 2.2}
                y1={dipole.cy + 1.8}
                y2={dipole.cy - 1.8}
              >
                <animate attributeName="opacity" dur="1.2s" repeatCount="indefinite" values={`${0.45 + dipole.phase};1;${0.45 + dipole.phase}`} />
              </line>
              <circle cx={dipole.cx} cy={dipole.cy} fill="rgba(248,250,252,0.78)" r="0.8" />
            </g>
          ))}
          <text fill="#f8fafc" fontSize="5" fontWeight="700" x="34" y="52">
            Gamma = N Gamma0
          </text>
          <text fill="#cbd5e1" fontSize="4" x="31" y="59">
            phase-aligned Trp dipoles
          </text>
        </svg>
      </div>
      <div className="control-grid">
        <label>
          Dipoles N
          <input aria-label="Dipoles N" max="100000" min="1" onChange={(event) => setDipoles(Number(event.target.value))} step="1" type="range" value={dipoles} />
        </label>
        <label>
          Dipole alignment
          <input aria-label="Dipole alignment" max="1" min="0.1" onChange={(event) => setAlignment(Number(event.target.value))} step="0.01" type="range" value={alignment} />
        </label>
        <label>
          Static disorder
          <input aria-label="Static disorder" max="1" min="0" onChange={(event) => setDisorder(Number(event.target.value))} step="0.01" type="range" value={disorder} />
        </label>
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="superradiance-enhancement">{model.effectiveEnhancement.toFixed(0)}</strong>
          effective Gamma/Gamma0
        </span>
        <span className="metric">
          <strong>{formatNumber(model.idealEnhancement)}x</strong>
          ideal Dicke limit
        </span>
        <span className="metric">
          <strong data-testid="superradiance-timescale">{model.brightLifetimeFs.toFixed(0)} fs</strong>
          bright-state emission
        </span>
        <span className="metric">
          <strong>{model.darkLifetimeSeconds.toFixed(1)} s</strong>
          dark-state reservoir
        </span>
      </div>
    </section>
  );
}
