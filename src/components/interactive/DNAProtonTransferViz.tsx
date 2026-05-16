"use client";

import { useMemo, useState } from "react";

type BasePair = "GC" | "AT";
type TransferPathway = "single" | "double";
type TransferMode = "quantum" | "classical";

const pairLabels: Record<BasePair, { left: string; right: string; tautomer: string; mispair: string }> = {
  GC: { left: "G", right: "C", tautomer: "G*-C*", mispair: "G*-T wobble" },
  AT: { left: "A", right: "T", tautomer: "A*-T*", mispair: "A*-C wobble" }
};

function tunnelingRatio(barrierEv: number, widthAngstrom: number, pathway: TransferPathway) {
  const massFactor = pathway === "double" ? 2 : 1;
  const tunnel = Math.exp(-5.6 * widthAngstrom * Math.sqrt(barrierEv * massFactor));
  const classical = Math.exp(-barrierEv / 0.0267);

  return tunnel / classical;
}

export function DNAProtonTransferViz() {
  const [basePair, setBasePair] = useState<BasePair>("GC");
  const [pathway, setPathway] = useState<TransferPathway>("double");
  const [mode, setMode] = useState<TransferMode>("quantum");
  const [barrierEv, setBarrierEv] = useState(0.55);
  const [widthAngstrom, setWidthAngstrom] = useState(1.25);

  const ratio = useMemo(() => tunnelingRatio(barrierEv, widthAngstrom, pathway), [barrierEv, pathway, widthAngstrom]);
  const labels = pairLabels[basePair];
  const landscape = Array.from({ length: 100 }, (_, index) => {
    const x = (index / 99) * 100;
    const q = (x - 50) / 24;
    const y = 78 - (barrierEv * 42 - 24 * (q * q - 1) ** 2 + (pathway === "single" ? 2 * q : 0));
    return `${x.toFixed(2)},${Math.min(92, Math.max(16, y)).toFixed(2)}`;
  }).join(" ");

  return (
    <section className="viz-panel">
      <p className="eyebrow">DNA proton transfer</p>
      <div className="pill-row">
        {(["GC", "AT"] as BasePair[]).map((pair) => (
          <button className={`filter-button ${basePair === pair ? "active" : ""}`} key={pair} onClick={() => setBasePair(pair)} type="button">
            {pair}
          </button>
        ))}
        {(["single", "double"] as TransferPathway[]).map((option) => (
          <button className={`filter-button ${pathway === option ? "active" : ""}`} key={option} onClick={() => setPathway(option)} type="button">
            {option} proton
          </button>
        ))}
        {(["quantum", "classical"] as TransferMode[]).map((option) => (
          <button className={`filter-button ${mode === option ? "active" : ""}`} key={option} onClick={() => setMode(option)} type="button">
            {option}
          </button>
        ))}
      </div>
      <div className="viz-stage">
        <svg aria-label="G-C and A-T base-pair proton transfer landscape" viewBox="0 0 100 100" width="100%" height="300">
          <rect fill="rgba(6,182,212,0.13)" height="30" rx="5" width="24" x="10" y="16" />
          <rect fill="rgba(139,92,246,0.14)" height="30" rx="5" width="24" x="66" y="16" />
          <text fill="#f8fafc" fontSize="9" textAnchor="middle" x="22" y="34">
            {labels.left}
          </text>
          <text fill="#f8fafc" fontSize="9" textAnchor="middle" x="78" y="34">
            {labels.right}
          </text>
          {[22, 31, 40].slice(0, basePair === "GC" ? 3 : 2).map((y, index) => (
            <g key={y}>
              <line stroke="rgba(226,232,240,0.34)" strokeDasharray="3 3" x1="35" x2="65" y1={y} y2={y} />
              <circle
                cx={mode === "quantum" ? 47 + Math.sin(index + barrierEv * 4) * 7 : 40 + index * 7}
                cy={y}
                fill={mode === "quantum" ? "var(--cyan-500)" : "var(--amber-500)"}
                r="2.2"
              />
            </g>
          ))}
          <text fill="#cbd5e1" fontSize="4.5" x="13" y="58">
            tautomer: {labels.tautomer}
          </text>
          <text fill="#fbbf24" fontSize="4.5" x="13" y="65">
            replication mispair: {labels.mispair}
          </text>
          <polyline fill="none" points={landscape} stroke="rgba(16,185,129,0.95)" strokeWidth="2" />
          {mode === "quantum" ? (
            <line stroke="rgba(6,182,212,0.9)" strokeDasharray="2 2" strokeWidth="2" x1="34" x2="66" y1="74" y2="74" />
          ) : (
            <path d="M34 74 C45 25, 55 25, 66 74" fill="none" stroke="rgba(245,158,11,0.9)" strokeDasharray="2 2" strokeWidth="2" />
          )}
        </svg>
      </div>
      <div className="control-grid">
        <label>
          Tautomer barrier eV
          <input aria-label="DNA tautomer barrier eV" max="0.8" min="0.2" onChange={(event) => setBarrierEv(Number(event.target.value))} step="0.01" type="range" value={barrierEv} />
        </label>
        <label>
          H-bond width A
          <input aria-label="DNA H-bond width angstrom" max="2.5" min="0.6" onChange={(event) => setWidthAngstrom(Number(event.target.value))} step="0.05" type="range" value={widthAngstrom} />
        </label>
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="dna-tunneling-ratio">{ratio.toExponential(2)}</strong>
          tunneling rate / classical rate
        </span>
        <span className="metric">
          <strong>10^-4 to 10^-5</strong>
          tautomer fraction
        </span>
      </div>
    </section>
  );
}
