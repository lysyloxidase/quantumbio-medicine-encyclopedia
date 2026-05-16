"use client";

import { useMemo, useState } from "react";

export function ConicalIntersection() {
  const [timeFs, setTimeFs] = useState(75);
  const [proteinGating, setProteinGating] = useState(0.9);
  const [coherence, setCoherence] = useState(0.82);

  const state = useMemo(() => {
    const progress = Math.min(1, timeFs / 200);
    const coordinate = progress < 0.38 ? progress / 0.38 : 0.5 + (progress - 0.38) * 0.82;
    const s1 = 0.42 + Math.abs(coordinate - 0.5) * 1.3;
    const s0 = 0.16 + (coordinate - 0.5) ** 2 * 2.1;
    const ciTraversal = Math.abs(timeFs - 75) <= 8;
    const productFormation = timeFs >= 190;
    const branch = 0.48 + proteinGating * 0.12 + coherence * 0.07;
    const quantumYield = Math.min(0.72, Math.max(0.22, branch));
    const chemicalStorage = quantumYield * 0.46;

    return { chemicalStorage, ciTraversal, coordinate, productFormation, quantumYield, s0, s1 };
  }, [coherence, proteinGating, timeFs]);

  return (
    <section className="viz-panel">
      <p className="eyebrow">Rhodopsin conical intersection</p>
      <div className="viz-stage">
        <svg aria-label="Two potential energy surfaces meeting at the rhodopsin conical intersection seam" viewBox="0 0 100 100" width="100%" height="300">
          <path d="M8 78 C28 30, 42 24, 50 50 C58 76, 72 72, 92 24" fill="none" stroke="rgba(139,92,246,0.95)" strokeWidth="2.7" />
          <path d="M8 28 C28 78, 42 76, 50 50 C58 24, 72 30, 92 78" fill="none" stroke="rgba(6,182,212,0.95)" strokeWidth="2.7" />
          <path d="M13 79 C25 72, 36 61, 50 50 S73 48, 88 72" fill="none" stroke="rgba(16,185,129,0.62)" strokeDasharray="3 3" strokeWidth="1.8" />
          <circle cx="50" cy="50" fill="var(--red-500)" r="2.5" />
          <text fill="#fca5a5" fontSize="4" fontWeight="700" x="53" y="48">
            CI seam
          </text>
          <circle cx={8 + state.coordinate * 84} cy={state.coordinate < 0.52 ? 78 - state.s1 * 34 : 78 - state.s0 * 34} fill="var(--emerald-500)" r="3.7">
            <animate attributeName="r" dur="1.1s" repeatCount="indefinite" values="3.3;5.2;3.3" />
          </circle>
          <text fill="#f8fafc" fontSize="4" x="9" y="15">
            Franck-Condon
          </text>
          <text fill="#f8fafc" fontSize="4" x="72" y="90">
            all-trans product
          </text>
          <text fill="#cbd5e1" fontSize="4" x="11" y="93">
            11-cis retinal
          </text>
        </svg>
      </div>
      <div className="control-grid">
        <label>
          Time fs
          <input aria-label="Time fs" max="200" min="0" onChange={(event) => setTimeFs(Number(event.target.value))} step="1" type="range" value={timeFs} />
        </label>
        <label>
          Protein gating
          <input aria-label="Protein gating" max="1" min="0" onChange={(event) => setProteinGating(Number(event.target.value))} step="0.01" type="range" value={proteinGating} />
        </label>
        <label>
          Vibrational coherence
          <input aria-label="Vibrational coherence" max="1" min="0" onChange={(event) => setCoherence(Number(event.target.value))} step="0.01" type="range" value={coherence} />
        </label>
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="ci-time">{state.ciTraversal ? "75 fs" : `${timeFs} fs`}</strong>
          CI traversal
        </span>
        <span className="metric">
          <strong data-testid="ci-product">{state.productFormation ? "200 fs" : "forming"}</strong>
          bathorhodopsin
        </span>
        <span className="metric">
          <strong data-testid="ci-quantum-yield">{state.quantumYield.toFixed(2)}</strong>
          quantum yield
        </span>
        <span className="metric">
          <strong>{(state.chemicalStorage * 100).toFixed(0)}%</strong>
          photon energy stored
        </span>
      </div>
    </section>
  );
}
