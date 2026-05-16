"use client";

import { useMemo, useState } from "react";

const examples = [
  { id: "complex-i", label: "Complex I N2-Q", deltaG: -0.3, lambda: 0.72, hda: 1.2, distance: 12 },
  { id: "complex-iv", label: "Complex IV CuA to heme a", deltaG: -0.1, lambda: 0.65, hda: 1.6, distance: 10 },
  { id: "photosystem", label: "photosystem hop", deltaG: -0.18, lambda: 0.55, hda: 2.4, distance: 9 }
] as const;

export function MarcusRateCalc() {
  const [deltaG, setDeltaG] = useState(-0.3);
  const [lambda, setLambda] = useState(0.72);
  const [hda, setHda] = useState(1.2);
  const [distance, setDistance] = useState(12);
  const [activeExample, setActiveExample] = useState<(typeof examples)[number]>(examples[0]);

  const model = useMemo(() => {
    const beta = 1.4;
    const thermal = 0.0267;
    const distanceFactor = Math.exp(-beta * Math.max(0, distance - 3.6));
    const hdaFactor = hda ** 2;
    const activation = Math.exp(-((deltaG + lambda) ** 2) / (4 * lambda * thermal));
    const rate = 1e13 * hdaFactor * distanceFactor * activation;
    const logRate = Math.log10(Math.max(rate, 1e-30));
    const moserDuttonLog = 13 - 0.6 * (distance - 3.6);
    const rulerDelta = logRate - moserDuttonLog;
    const region = Math.abs(deltaG + lambda) < 0.08 ? "activationless" : deltaG < -lambda ? "inverted" : "normal";
    return { logRate, moserDuttonLog, rate, region, rulerDelta };
  }, [deltaG, distance, hda, lambda]);

  function applyExample(example: (typeof examples)[number]) {
    setActiveExample(example);
    setDeltaG(example.deltaG);
    setLambda(example.lambda);
    setHda(example.hda);
    setDistance(example.distance);
  }

  const curve = Array.from({ length: 80 }, (_, index) => {
    const r = 4 + (index / 79) * 20;
    const log = 13 - 0.6 * (r - 3.6);
    const x = 10 + ((r - 4) / 20) * 80;
    const y = 86 - ((log + 2) / 15) * 70;
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ");

  return (
    <section className="viz-panel">
      <p className="eyebrow">Marcus electron-transfer rate</p>
      <div className="pill-row" role="group" aria-label="Respiratory chain example">
        {examples.map((example) => (
          <button aria-pressed={activeExample.id === example.id} className={`filter-button ${activeExample.id === example.id ? "active" : ""}`} key={example.id} onClick={() => applyExample(example)} type="button">
            {example.label}
          </button>
        ))}
      </div>
      <div className="viz-stage">
        <svg aria-label="Marcus rate compared with the Moser-Dutton distance ruler" height="280" viewBox="0 0 100 100" width="100%">
          <line stroke="rgba(148,163,184,0.28)" x1="10" x2="92" y1="86" y2="86" />
          <line stroke="rgba(148,163,184,0.28)" x1="10" x2="10" y1="12" y2="86" />
          <polyline fill="none" points={curve} stroke="rgba(6,182,212,0.95)" strokeWidth="2" />
          <circle cx={10 + ((distance - 4) / 20) * 80} cy={86 - ((model.logRate + 2) / 15) * 70} fill="var(--emerald-500)" r="3.6" />
          <text fill="#f8fafc" fontSize="4" x="15" y="17">
            log10 kmax = 13 - 0.6(r - 3.6)
          </text>
          <text fill="#cbd5e1" fontSize="4" x="58" y="94">
            donor-acceptor distance A
          </text>
        </svg>
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="marcus-rate">{model.rate.toExponential(2)}</strong>
          s^-1
        </span>
        <span className="metric">
          <strong data-testid="marcus-log-rate">{model.logRate.toFixed(2)}</strong>
          log10 kET
        </span>
        <span className="metric">
          <strong>{model.moserDuttonLog.toFixed(2)}</strong>
          Moser-Dutton line
        </span>
        <span className="metric">
          <strong data-testid="marcus-ruler-delta">{model.rulerDelta.toFixed(2)}</strong>
          log-unit offset
        </span>
        <span className="metric">
          <strong>{model.region}</strong>
          Marcus region
        </span>
      </div>
      <div className="control-grid">
        <label>
          Delta G eV
          <input aria-label="Delta G eV" max="0.5" min="-1.2" onChange={(event) => setDeltaG(Number(event.target.value))} step="0.05" type="range" value={deltaG} />
        </label>
        <label>
          Lambda eV
          <input aria-label="Lambda eV" max="1.5" min="0.1" onChange={(event) => setLambda(Number(event.target.value))} step="0.05" type="range" value={lambda} />
        </label>
        <label>
          HDA coupling scale
          <input aria-label="HDA coupling scale" max="3" min="0.2" onChange={(event) => setHda(Number(event.target.value))} step="0.1" type="range" value={hda} />
        </label>
        <label>
          Distance A
          <input aria-label="Distance A" max="24" min="4" onChange={(event) => setDistance(Number(event.target.value))} step="1" type="range" value={distance} />
        </label>
      </div>
    </section>
  );
}
