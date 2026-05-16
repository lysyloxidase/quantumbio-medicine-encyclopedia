"use client";

import { useMemo, useState } from "react";

function crossSectionBarns(energyEv: number) {
  return 3837 / Math.sqrt(Math.max(energyEv / 0.025, 0.02));
}

export function BNCTReactionViz() {
  const [boronTumorPpm, setBoronTumorPpm] = useState(30);
  const [boronNormalPpm, setBoronNormalPpm] = useState(8);
  const [neutronEnergyEv, setNeutronEnergyEv] = useState(0.025);
  const crossSection = useMemo(() => crossSectionBarns(neutronEnergyEv), [neutronEnergyEv]);
  const uptakeRatio = boronTumorPpm / Math.max(boronNormalPpm, 0.1);
  const selectivity = uptakeRatio * crossSection;
  const curve = Array.from({ length: 100 }, (_, index) => {
    const energy = 0.001 + (index / 99) * 0.499;
    const x = 8 + (energy / 0.5) * 84;
    const y = 88 - Math.min(0.95, crossSectionBarns(energy) / 20000) * 70;
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ");

  return (
    <section className="viz-panel">
      <p className="eyebrow">BNCT reaction</p>
      <div className="viz-stage">
        <svg aria-label="Boron neutron capture reaction with 9 micrometer single-cell range" viewBox="0 0 100 100" width="100%" height="320">
          <circle cx="50" cy="43" fill="rgba(6,182,212,0.22)" r="11" stroke="rgba(6,182,212,0.9)" />
          <text fill="#e2e8f0" fontSize="6" textAnchor="middle" x="50" y="45">
            10B
          </text>
          <line stroke="rgba(226,232,240,0.8)" strokeWidth="2" x1="10" x2="38" y1="43" y2="43" />
          <line stroke="rgba(16,185,129,0.95)" strokeWidth="2.4" x1="58" x2="86" y1="38" y2="21" />
          <line stroke="rgba(239,68,68,0.95)" strokeWidth="2.4" x1="58" x2="86" y1="48" y2="65" />
          <text fill="#cbd5e1" fontSize="4.5" x="13" y="37">
            thermal n
          </text>
          <text fill="#cbd5e1" fontSize="4.5" x="80" y="18">
            alpha
          </text>
          <text fill="#cbd5e1" fontSize="4.5" x="81" y="72">
            7Li
          </text>
          <text fill="#fbbf24" fontSize="4.5" x="39" y="60">
            2.79 MeV
          </text>
          <circle cx="27" cy="76" fill="rgba(139,92,246,0.08)" r="13" stroke="rgba(139,92,246,0.52)" />
          <line stroke="rgba(245,158,11,0.95)" strokeWidth="2" x1="27" x2="52" y1="76" y2="76" />
          <text fill="#fbbf24" fontSize="4.5" x="19" y="94">
            9 micrometer range, one cell scale
          </text>
          <polyline fill="none" points={curve} stroke="rgba(6,182,212,0.82)" strokeWidth="1.6" />
        </svg>
      </div>
      <div className="control-grid">
        <label>
          Tumor 10B ppm
          <input aria-label="Tumor boron ppm" max="80" min="5" onChange={(event) => setBoronTumorPpm(Number(event.target.value))} step="1" type="range" value={boronTumorPpm} />
        </label>
        <label>
          Normal 10B ppm
          <input aria-label="Normal boron ppm" max="40" min="1" onChange={(event) => setBoronNormalPpm(Number(event.target.value))} step="1" type="range" value={boronNormalPpm} />
        </label>
        <label>
          Neutron energy eV
          <input aria-label="Neutron energy eV" max="0.5" min="0.001" onChange={(event) => setNeutronEnergyEv(Number(event.target.value))} step="0.001" type="range" value={neutronEnergyEv} />
        </label>
      </div>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="bnct-cross-section">{crossSection.toFixed(0)}</strong>
          barns
        </span>
        <span className="metric">
          <strong data-testid="bnct-range">9 micrometer</strong>
          recoil range
        </span>
        <span className="metric">
          <strong>{uptakeRatio.toFixed(1)}x</strong>
          tumor / normal uptake
        </span>
        <span className="metric">
          <strong>{selectivity.toFixed(0)}</strong>
          relative selectivity
        </span>
      </div>
    </section>
  );
}
