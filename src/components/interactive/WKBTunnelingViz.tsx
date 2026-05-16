"use client";

import { useMemo, useState } from "react";

type ParticleKey = "H" | "D" | "T" | "electron";
type PresetKey = "p450" | "dna" | "electron";

const particles: Record<ParticleKey, { label: string; mass: number }> = {
  H: { label: "H", mass: 1 },
  D: { label: "D", mass: 2 },
  T: { label: "T", mass: 3 },
  electron: { label: "e-", mass: 1 / 1836 }
};

const presets: Record<PresetKey, { label: string; barrierEv: number; widthAngstrom: number; energyEv: number; particle: ParticleKey }> = {
  p450: {
    label: "P450 C-H abstraction",
    barrierEv: 0.75,
    widthAngstrom: 1.75,
    energyEv: 0.2,
    particle: "H"
  },
  dna: {
    label: "DNA G-C transfer",
    barrierEv: 0.48,
    widthAngstrom: 1.35,
    energyEv: 0.12,
    particle: "H"
  },
  electron: {
    label: "Electron in protein",
    barrierEv: 0.35,
    widthAngstrom: 5,
    energyEv: 0.05,
    particle: "electron"
  }
};

function transmission(barrierEv: number, widthAngstrom: number, energyEv: number, particle: ParticleKey) {
  const effectiveBarrier = Math.max(barrierEv - energyEv, 0.005);
  const exponent = -6.4 * widthAngstrom * Math.sqrt(effectiveBarrier * particles[particle].mass);
  return Math.exp(Math.max(exponent, -80));
}

function classicalBoltzmann(barrierEv: number, energyEv: number) {
  const thermalEv = 0.0257;
  return Math.exp(-Math.max(barrierEv - energyEv, 0.005) / thermalEv);
}

export function WKBTunnelingViz() {
  const [barrierEv, setBarrierEv] = useState(presets.p450.barrierEv);
  const [widthAngstrom, setWidthAngstrom] = useState(presets.p450.widthAngstrom);
  const [energyEv, setEnergyEv] = useState(presets.p450.energyEv);
  const [particle, setParticle] = useState<ParticleKey>(presets.p450.particle);
  const [activePreset, setActivePreset] = useState<PresetKey>("p450");

  const metrics = useMemo(() => {
    const selectedTransmission = transmission(barrierEv, widthAngstrom, energyEv, particle);
    const hTransmission = transmission(barrierEv, widthAngstrom, energyEv, "H");
    const dTransmission = transmission(barrierEv, widthAngstrom, energyEv, "D");
    const kie = hTransmission / dTransmission;
    const enhancement = hTransmission / classicalBoltzmann(barrierEv, energyEv);

    return { selectedTransmission, hTransmission, dTransmission, kie, enhancement };
  }, [barrierEv, energyEv, particle, widthAngstrom]);

  const wavePath = useMemo(() => {
    return Array.from({ length: 100 }, (_, index) => {
      const x = (index / 99) * 100;
      const barrierStart = 38;
      const barrierEnd = 38 + Math.min(48, widthAngstrom * 8.4);
      const damping =
        x > barrierStart && x < barrierEnd
          ? Math.exp(-((x - barrierStart) / 12) * Math.sqrt(particles[particle].mass))
          : x >= barrierEnd
            ? Math.max(metrics.selectedTransmission * 8, 0.04)
            : 1;
      const y = 50 - Math.sin(index * 0.38) * 21 * damping;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    }).join(" ");
  }, [metrics.selectedTransmission, particle, widthAngstrom]);

  function applyPreset(key: PresetKey) {
    const preset = presets[key];
    setBarrierEv(preset.barrierEv);
    setWidthAngstrom(preset.widthAngstrom);
    setEnergyEv(preset.energyEv);
    setParticle(preset.particle);
    setActivePreset(key);
  }

  return (
    <section className="viz-panel">
      <p className="eyebrow">WKB tunneling</p>
      <div className="pill-row" aria-label="WKB presets">
        {(Object.keys(presets) as PresetKey[]).map((key) => (
          <button className={`filter-button ${activePreset === key ? "active" : ""}`} key={key} onClick={() => applyPreset(key)} type="button">
            {presets[key].label}
          </button>
        ))}
      </div>
      <div className="viz-stage">
        <svg aria-label="WKB barrier, energy, and wavefunction psi(x)" viewBox="0 0 100 100" width="100%" height="280">
          <rect
            fill="rgba(239,68,68,0.22)"
            height={66}
            stroke="rgba(239,68,68,0.72)"
            width={Math.min(48, widthAngstrom * 8.4)}
            x={38}
            y={18 + (2 - barrierEv) * 9}
          />
          <line stroke="rgba(245,158,11,0.9)" strokeDasharray="3 3" strokeWidth="1.5" x1="0" x2="100" y1={78 - energyEv * 26} y2={78 - energyEv * 26} />
          <polyline fill="none" points={wavePath} stroke="rgba(6,182,212,0.95)" strokeWidth="2" />
          <line x1="0" x2="100" y1="50" y2="50" stroke="rgba(148,163,184,0.24)" />
          <text fill="#cbd5e1" fontSize="4" x="4" y="12">
            psi(x), V0, and E
          </text>
        </svg>
      </div>
      <div className="control-grid">
        <label>
          Barrier height V0 eV
          <input aria-label="Barrier height V0 eV" max="2" min="0.1" onChange={(event) => setBarrierEv(Number(event.target.value))} step="0.01" type="range" value={barrierEv} />
        </label>
        <label>
          Barrier width L A
          <input aria-label="Barrier width L angstrom" max="5" min="0.5" onChange={(event) => setWidthAngstrom(Number(event.target.value))} step="0.05" type="range" value={widthAngstrom} />
        </label>
        <label>
          Particle energy E eV
          <input aria-label="Particle energy E eV" max={Math.max(0.11, barrierEv - 0.01)} min="0.05" onChange={(event) => setEnergyEv(Number(event.target.value))} step="0.01" type="range" value={Math.min(energyEv, barrierEv - 0.01)} />
        </label>
      </div>
      <fieldset className="surface" style={{ padding: 12 }}>
        <legend>Particle mass</legend>
        <div className="pill-row">
          {(Object.keys(particles) as ParticleKey[]).map((key) => (
            <button className={`filter-button ${particle === key ? "active" : ""}`} key={key} onClick={() => setParticle(key)} type="button">
              {particles[key].label}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="metric-row">
        <span className="metric">
          <strong data-testid="wkb-transmission">{metrics.selectedTransmission.toExponential(2)}</strong>
          Transmission T(E)
        </span>
        <span className="metric">
          <strong data-testid="wkb-kie">{metrics.kie.toFixed(1)}</strong>
          KIE = T_H/T_D
        </span>
        <span className="metric">
          <strong data-testid="wkb-enhancement">{metrics.enhancement.toExponential(2)}</strong>
          Tunneling enhancement
        </span>
      </div>
    </section>
  );
}
