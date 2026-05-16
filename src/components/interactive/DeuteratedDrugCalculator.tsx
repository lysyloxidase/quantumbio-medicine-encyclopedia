"use client";

import { useMemo, useState } from "react";

const cases = [
  {
    id: "deutetrabenazine",
    label: "deutetrabenazine",
    bond: "O-demethyl C-D",
    enzyme: "CYP2D6",
    kie: 6.5,
    pkExtension: 50,
    indication: "Huntington chorea and tardive dyskinesia"
  },
  {
    id: "donafenib",
    label: "donafenib",
    bond: "deuterated sorafenib scaffold",
    enzyme: "oxidative metabolism",
    kie: 2.3,
    pkExtension: 28,
    indication: "advanced hepatocellular carcinoma"
  },
  {
    id: "rt001",
    label: "D-PUFA RT001",
    bond: "bis-allylic C-D",
    enzyme: "lipid autoxidation chain",
    kie: 11,
    pkExtension: 0,
    indication: "Friedreich ataxia investigation"
  }
] as const;

export function DeuteratedDrugCalculator() {
  const [activeCase, setActiveCase] = useState<(typeof cases)[number]>(cases[0]);
  const [pathwayCompetition, setPathwayCompetition] = useState(0.22);
  const [bindingLimit, setBindingLimit] = useState(0.18);

  const model = useMemo(() => {
    const chemistryGain = Math.log2(activeCase.kie) * 24;
    const systemLoss = (pathwayCompetition + bindingLimit) * 58;
    const predictedExtension = Math.max(0, activeCase.pkExtension > 0 ? activeCase.pkExtension + (0.4 - pathwayCompetition - bindingLimit) * 20 : chemistryGain - systemLoss);
    const activeMetaboliteHalfLife = 6.4 * (1 + predictedExtension / 100);
    return { activeMetaboliteHalfLife, chemistryGain, predictedExtension, systemLoss };
  }, [activeCase, bindingLimit, pathwayCompetition]);

  return (
    <section className="viz-panel">
      <p className="eyebrow">Deuterated drug PK calculator</p>
      <div className="pill-row" role="group" aria-label="Deuterated drug case">
        {cases.map((item) => (
          <button aria-pressed={activeCase.id === item.id} className={`filter-button ${activeCase.id === item.id ? "active" : ""}`} key={item.id} onClick={() => setActiveCase(item)} type="button">
            {item.label}
          </button>
        ))}
      </div>
      <div className="viz-stage">
        <svg aria-label="Deutetrabenazine HTBZ pharmacokinetic curve extension" height="260" viewBox="0 0 100 100" width="100%">
          <line stroke="rgba(148,163,184,0.28)" x1="9" x2="92" y1="86" y2="86" />
          <line stroke="rgba(148,163,184,0.28)" x1="9" x2="9" y1="14" y2="86" />
          <path d="M10 82 C 21 30, 34 24, 48 38 S 78 76, 91 82" fill="none" stroke="rgba(148,163,184,0.7)" strokeWidth="2" />
          <path d="M10 82 C 21 34, 36 24, 53 32 S 84 62, 92 74" fill="none" stroke="rgba(16,185,129,0.94)" strokeWidth="2.6" />
          <text fill="#cbd5e1" fontSize="4" x="14" y="20">
            parent exposure
          </text>
          <text fill="#a7f3d0" fontSize="4" x="56" y="31">
            deuterated exposure
          </text>
          <text fill="#f8fafc" fontSize="4.2" x="13" y="94">
            HTBZ active metabolite concentration
          </text>
        </svg>
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="deuterated-kie">{activeCase.kie.toFixed(1)}</strong>
          expected KIE
        </span>
        <span className="metric">
          <strong data-testid="deuterated-pk-extension">{model.predictedExtension.toFixed(0)}%</strong>
          PK extension
        </span>
        <span className="metric">
          <strong>{model.activeMetaboliteHalfLife.toFixed(1)} h</strong>
          metabolite half-life model
        </span>
        <span className="metric">
          <strong>{activeCase.enzyme}</strong>
          primary process
        </span>
      </div>
      <div className="control-grid">
        <label>
          Alternative pathway competition
          <input aria-label="Alternative pathway competition" max="1" min="0" onChange={(event) => setPathwayCompetition(Number(event.target.value))} step="0.01" type="range" value={pathwayCompetition} />
        </label>
        <label>
          Binding or delivery rate limit
          <input aria-label="Binding or delivery rate limit" max="1" min="0" onChange={(event) => setBindingLimit(Number(event.target.value))} step="0.01" type="range" value={bindingLimit} />
        </label>
      </div>
      <p>
        {activeCase.label}: {activeCase.bond}; {activeCase.indication}.
      </p>
    </section>
  );
}
