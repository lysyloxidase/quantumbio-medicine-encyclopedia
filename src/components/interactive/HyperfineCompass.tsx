"use client";

import { useMemo, useState } from "react";

export function HyperfineCompass() {
  const [fieldMicrotesla, setFieldMicrotesla] = useState(50);
  const [hyperfineMt, setHyperfineMt] = useState(0.4);
  const [exchangeMt, setExchangeMt] = useState(0.04);

  const fieldMt = fieldMicrotesla / 1000;
  const inVitroFieldMicrotesla = 1000;
  const earthFieldMicrotesla = 50;
  const sensitivityGap = inVitroFieldMicrotesla / earthFieldMicrotesla;
  const regime = fieldMicrotesla >= 500 ? "in-vitro mT test regime" : "in-vivo microtesla regime";

  const points = useMemo(() => {
    const fieldMatch = Math.exp(-Math.abs(fieldMt - hyperfineMt) / 0.85);
    const exchangeSuppression = 1 / (1 + exchangeMt * 14);

    return Array.from({ length: 97 }, (_, index) => {
      const theta = (index / 96) * Math.PI * 2;
      const anisotropy = 0.2 * Math.cos(theta) * fieldMatch * exchangeSuppression;
      const tetradTerm = 0.11 * Math.sin(theta * 2 + hyperfineMt * Math.PI) * (0.7 + exchangeSuppression * 0.3);
      const yieldValue = 0.46 + anisotropy + tetradTerm;
      const radius = 20 + yieldValue * 28;
      const x = 50 + Math.cos(theta) * radius;
      const y = 50 + Math.sin(theta) * radius;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    }).join(" ");
  }, [exchangeMt, fieldMt, hyperfineMt]);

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
          <text fill="#f8fafc" fontSize="4" x="9" y="12">
            Phi_S(theta)
          </text>
          <text fill="#fbbf24" fontSize="4" x="9" y="91">
            anisotropic radical-pair yield
          </text>
        </svg>
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="compass-field">{fieldMicrotesla.toFixed(0)} microtesla</strong>
          B strength
        </span>
        <span className="metric">
          <strong data-testid="compass-regime">{regime}</strong>
          field regime
        </span>
        <span className="metric">
          <strong data-testid="compass-sensitivity-gap">mT in vitro vs 50 microtesla in vivo: {sensitivityGap.toFixed(0)}x gap</strong>
          sensitivity gap
        </span>
        <span className="metric">
          <strong>driven motion can narrow it</strong>
          proposed resolution
        </span>
      </div>
      <div className="control-grid">
        <label>
          B field strength microtesla
          <input aria-label="B field strength microtesla" max="5000" min="0" onChange={(event) => setFieldMicrotesla(Number(event.target.value))} step="10" type="range" value={fieldMicrotesla} />
        </label>
        <label>
          Hyperfine A mT
          <input aria-label="Hyperfine A mT" max="2" min="0.01" onChange={(event) => setHyperfineMt(Number(event.target.value))} step="0.01" type="range" value={hyperfineMt} />
        </label>
        <label>
          Exchange J mT
          <input aria-label="Exchange J mT" max="0.5" min="0" onChange={(event) => setExchangeMt(Number(event.target.value))} step="0.01" type="range" value={exchangeMt} />
        </label>
      </div>
    </section>
  );
}
