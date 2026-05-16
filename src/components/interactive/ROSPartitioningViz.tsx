"use client";

import { useMemo, useState } from "react";

const electronGyroMhzPerMicrotesla = 0.028;

function gaussian(value: number, center: number, width: number) {
  return Math.exp(-((value - center) ** 2) / (2 * width ** 2));
}

export function ROSPartitioningViz() {
  const [fieldMicrotesla, setFieldMicrotesla] = useState(50);
  const [rfMhz, setRfMhz] = useState(1.4);
  const [hyperfineMt, setHyperfineMt] = useState(0.05);
  const resonanceMhz = fieldMicrotesla * electronGyroMhzPerMicrotesla;

  const partition = useMemo(() => {
    const resonance = gaussian(rfMhz, resonanceMhz, 0.18 + hyperfineMt * 0.9);
    const baselineRatio = 1.2 + hyperfineMt * 8;
    const ratio = baselineRatio + resonance * 2.8;
    const tripletYield = ratio / (1 + ratio);
    const singletYield = 1 - tripletYield;
    return { resonance, ratio, tripletYield, singletYield };
  }, [hyperfineMt, resonanceMhz, rfMhz]);

  const ratioCurve = Array.from({ length: 101 }, (_, index) => {
    const frequency = (index / 100) * 10;
    const peak = gaussian(frequency, resonanceMhz, 0.18 + hyperfineMt * 0.9);
    const ratio = 1.2 + hyperfineMt * 8 + peak * 2.8;
    const x = 8 + (frequency / 10) * 84;
    const y = 88 - Math.min(0.95, ratio / 5.2) * 70;
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ");

  return (
    <section className="viz-panel">
      <p className="eyebrow">Radical-pair ROS partitioning</p>
      <div className="viz-stage">
        <svg aria-label="ROS O2 radical anion to H2O2 ratio with Zeeman resonance peak" viewBox="0 0 100 100" width="100%" height="300">
          <line stroke="rgba(148,163,184,0.28)" x1="8" x2="92" y1="88" y2="88" />
          <line stroke="rgba(148,163,184,0.28)" x1="8" x2="8" y1="18" y2="88" />
          <polyline fill="none" points={ratioCurve} stroke="rgba(6,182,212,0.95)" strokeWidth="2" />
          <line stroke="rgba(245,158,11,0.9)" strokeDasharray="3 3" x1={8 + (resonanceMhz / 10) * 84} x2={8 + (resonanceMhz / 10) * 84} y1="16" y2="90" />
          <circle cx={8 + (rfMhz / 10) * 84} cy={88 - Math.min(0.95, partition.ratio / 5.2) * 70} fill="var(--emerald-500)" r="3.5" />
          <text fill="#fbbf24" fontSize="4" x="48" y="16">
            Zeeman resonance
          </text>
          <text fill="#cbd5e1" fontSize="4" x="12" y="96">
            RF frequency MHz
          </text>
        </svg>
      </div>
      <div className="control-grid">
        <label>
          B field microtesla
          <input aria-label="B field microtesla" max="100" min="0" onChange={(event) => setFieldMicrotesla(Number(event.target.value))} step="1" type="range" value={fieldMicrotesla} />
        </label>
        <label>
          RF frequency MHz
          <input aria-label="RF frequency MHz" max="10" min="0" onChange={(event) => setRfMhz(Number(event.target.value))} step="0.01" type="range" value={rfMhz} />
        </label>
        <label>
          Hyperfine coupling mT
          <input aria-label="Hyperfine coupling mT" max="1" min="0.01" onChange={(event) => setHyperfineMt(Number(event.target.value))} step="0.01" type="range" value={hyperfineMt} />
        </label>
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="ros-ratio">{partition.ratio.toFixed(2)}</strong>
          O2*- / H2O2 ratio
        </span>
        <span className="metric">
          <strong data-testid="ros-resonance">{resonanceMhz.toFixed(2)} MHz</strong>
          Zeeman peak
        </span>
        <span className="metric">
          <strong>{partition.tripletYield.toFixed(2)}</strong>
          triplet yield
        </span>
        <span className="metric">
          <strong>{partition.singletYield.toFixed(2)}</strong>
          singlet yield
        </span>
      </div>
    </section>
  );
}
