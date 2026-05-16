"use client";

import { useMemo, useState } from "react";

const examples = [
  {
    id: "p450cam",
    label: "P450cam camphor",
    bondStrength: 0.43,
    oxoCharacter: 0.95,
    observedKie: 52,
    enzyme: "camphor 5-hydroxylation"
  },
  {
    id: "monooxygenase",
    label: "mono-oxygenase variant",
    bondStrength: 0.36,
    oxoCharacter: 0.72,
    observedKie: 9.5,
    enzyme: "intrinsic H abstraction"
  },
  {
    id: "cyp3a4",
    label: "CYP3A4 O-dealkylation",
    bondStrength: 0.31,
    oxoCharacter: 0.58,
    observedKie: 4.2,
    enzyme: "masked by binding and product branching"
  }
] as const;

export function KIECalculator() {
  const [temperature, setTemperature] = useState(310);
  const [bondStrength, setBondStrength] = useState(0.43);
  const [oxoCharacter, setOxoCharacter] = useState(0.95);
  const [activeExample, setActiveExample] = useState<(typeof examples)[number]>(examples[0]);

  const model = useMemo(() => {
    const thermal = 8.617e-5 * temperature;
    const tunnelingTerm = Math.exp((bondStrength * (0.13 + oxoCharacter * 0.08)) / thermal);
    const predictedKie = Math.min(90, Math.max(1.2, tunnelingTerm));
    const semiclassicalLimit = 7;
    const tunnelingRequired = activeExample.observedKie > semiclassicalLimit;
    const kcatCorrelation = 0.62;
    return { kcatCorrelation, predictedKie, semiclassicalLimit, tunnelingRequired };
  }, [activeExample.observedKie, bondStrength, oxoCharacter, temperature]);

  function applyExample(example: (typeof examples)[number]) {
    setActiveExample(example);
    setBondStrength(example.bondStrength);
    setOxoCharacter(example.oxoCharacter);
  }

  return (
    <section className="viz-panel">
      <p className="eyebrow">P450 kinetic isotope effect</p>
      <div className="pill-row" role="group" aria-label="CYP example">
        {examples.map((example) => (
          <button aria-pressed={activeExample.id === example.id} className={`filter-button ${activeExample.id === example.id ? "active" : ""}`} key={example.id} onClick={() => applyExample(example)} type="button">
            {example.label}
          </button>
        ))}
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="kie-observed">{activeExample.observedKie.toFixed(activeExample.observedKie > 10 ? 0 : 1)}</strong>
          observed kH/kD
        </span>
        <span className="metric">
          <strong data-testid="kie-predicted">{model.predictedKie.toFixed(1)}</strong>
          tunneling prediction
        </span>
        <span className="metric">
          <strong>{model.semiclassicalLimit}</strong>
          semiclassical ceiling
        </span>
        <span className="metric">
          <strong data-testid="kie-r2">{model.kcatCorrelation.toFixed(2)}</strong>
          Guengerich r2
        </span>
      </div>
      <div className="viz-stage">
        <svg aria-label="Predicted and measured cytochrome P450 kinetic isotope effects" height="260" viewBox="0 0 100 100" width="100%">
          <line stroke="rgba(148,163,184,0.28)" x1="10" x2="92" y1="84" y2="84" />
          <line stroke="rgba(148,163,184,0.28)" x1="10" x2="10" y1="12" y2="84" />
          <line stroke="rgba(245,158,11,0.78)" strokeDasharray="3 3" x1="10" x2="92" y1={84 - (model.semiclassicalLimit / 60) * 68} y2={84 - (model.semiclassicalLimit / 60) * 68} />
          {examples.map((example, index) => {
            const x = 24 + index * 27;
            const y = 84 - (Math.min(60, example.observedKie) / 60) * 68;
            return (
              <g key={example.id}>
                <line stroke={activeExample.id === example.id ? "var(--emerald-500)" : "rgba(6,182,212,0.62)"} strokeWidth="4" x1={x} x2={x} y1="84" y2={y} />
                <circle cx={x} cy={y} fill={activeExample.id === example.id ? "var(--emerald-500)" : "var(--cyan-500)"} r="3.2" />
                <text fill="#cbd5e1" fontSize="3.8" textAnchor="middle" x={x} y="92">
                  {example.id}
                </text>
              </g>
            );
          })}
          <text fill="#fbbf24" fontSize="4" x="52" y={80 - (model.semiclassicalLimit / 60) * 68}>
            KIE 7 limit
          </text>
          <text fill="#f8fafc" fontSize="4" x="14" y="18">
            {activeExample.enzyme}
          </text>
        </svg>
      </div>
      <div className="control-grid">
        <label>
          Temperature K
          <input aria-label="Temperature K" max="330" min="280" onChange={(event) => setTemperature(Number(event.target.value))} step="1" type="range" value={temperature} />
        </label>
        <label>
          Substrate C-H bond strength eV
          <input aria-label="Substrate C-H bond strength eV" max="0.5" min="0.2" onChange={(event) => setBondStrength(Number(event.target.value))} step="0.01" type="range" value={bondStrength} />
        </label>
        <label>
          Compound I oxo character
          <input aria-label="Compound I oxo character" max="1" min="0.2" onChange={(event) => setOxoCharacter(Number(event.target.value))} step="0.01" type="range" value={oxoCharacter} />
        </label>
      </div>
      <p>{model.tunnelingRequired ? "Observed isotope effect exceeds the semi-classical zero-point limit, so tunneling is required." : "Observed isotope effect can be partly masked by non-chemical rate limits."}</p>
    </section>
  );
}
