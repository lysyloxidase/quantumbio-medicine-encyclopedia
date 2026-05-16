"use client";

import { ArrowDownAZ, ArrowUpAZ } from "lucide-react";
import { useMemo, useState } from "react";

type SortKey = "modality" | "sensitivity" | "setting" | "clinicalRole";

interface DiagnosticRow {
  modality: string;
  principle: string;
  sensitivity: string;
  sensitivityScore: number;
  setting: string;
  clinicalRole: string;
}

const rows: DiagnosticRow[] = [
  {
    modality: "SQUID-MEG/MCG",
    principle: "Josephson tunneling",
    sensitivity: "<1 fT/sqrt(Hz)",
    sensitivityScore: 0.8,
    setting: "Shielded room, cryogenic",
    clinicalRole: "Epilepsy localization, presurgical mapping, MCG benchmark"
  },
  {
    modality: "He-4 OPM",
    principle: "Metastable helium spin precession",
    sensitivity: "fT/sqrt(Hz)",
    sensitivityScore: 5,
    setting: "Room temperature, shield-light",
    clinicalRole: "Interictal epileptic activity and complementary OPM arrays"
  },
  {
    modality: "OPM-MEG alkali SERF",
    principle: "Atomic Larmor precession",
    sensitivity: "~10 fT/sqrt(Hz)",
    sensitivityScore: 10,
    setting: "Wearable, actively nulled",
    clinicalRole: "Pediatric, ambulatory, movement-tolerant MEG"
  },
  {
    modality: "Clinical OPM-MEG",
    principle: "Atomic Larmor precession",
    sensitivity: "<15 fT/sqrt(Hz)",
    sensitivityScore: 15,
    setting: "Portable platform",
    clinicalRole: "Clinical epilepsy and functional mapping"
  },
  {
    modality: "Pediatric OPM-MEG",
    principle: "Flexible atomic spin sensors",
    sensitivity: "microvolt-equivalent clinical maps",
    sensitivityScore: 18,
    setting: "Child-sized wearable helmets",
    clinicalRole: "Pediatric epilepsy and developmental neuroscience"
  },
  {
    modality: "OPM clinical epilepsy",
    principle: "Atomic Larmor precession",
    sensitivity: "comparable to SQUID workflows",
    sensitivityScore: 22,
    setting: "Portable clinical MEG",
    clinicalRole: "Presurgical workup for focal epilepsy"
  },
  {
    modality: "NV-diamond magnetometry",
    principle: "ODMR of 3A2 defect spins",
    sensitivity: "15 pT/sqrt(Hz) bulk",
    sensitivityScore: 15000,
    setting: "Room temperature prototype",
    clinicalRole: "Single-neuron action-potential magnetic detection"
  },
  {
    modality: "NV-diamond nanoscale",
    principle: "ODMR of shallow NV ensembles",
    sensitivity: "nT nanoscale",
    sensitivityScore: 90000,
    setting: "Chip-scale materials and biosensing",
    clinicalRole: "Nanoscale magnetic labels and prototype molecular diagnostics"
  },
  {
    modality: "NMR/MRI nuclei",
    principle: "Nuclear Zeeman splitting",
    sensitivity: "mM to microM",
    sensitivityScore: 100000,
    setting: "Clinical scanner",
    clinicalRole: "Routine 1H MRI, 19F/31P/129Xe specialty imaging"
  },
  {
    modality: "Hyperpolarized 13C MRI",
    principle: "Dynamic nuclear polarization",
    sensitivity: "mM to microM metabolic signal",
    sensitivityScore: 120000,
    setting: "Polarizer plus MRI",
    clinicalRole: "Pyruvate metabolism in prostate, brain tumor, and heart"
  },
  {
    modality: "PHIP/SABRE",
    principle: "Parahydrogen singlet order",
    sensitivity: "DNP-class in selected probes",
    sensitivityScore: 130000,
    setting: "Preclinical to early human",
    clinicalRole: "Low-cost hyperpolarization for pyruvate and 15N probes"
  },
  {
    modality: "EPR / Overhauser MRI",
    principle: "Electron Zeeman resonance",
    sensitivity: "microM radical signal",
    sensitivityScore: 160000,
    setting: "Specialized scanner",
    clinicalRole: "Oximetry, free radicals, pH mapping"
  }
];

const labels: Record<SortKey, string> = {
  modality: "Modality",
  sensitivity: "Sensitivity",
  setting: "Setting",
  clinicalRole: "Clinical Role"
};

export function DiagnosticComparisonViz() {
  const [sortKey, setSortKey] = useState<SortKey>("sensitivity");
  const [ascending, setAscending] = useState(true);

  const sortedRows = useMemo(() => {
    return [...rows].sort((a, b) => {
      const direction = ascending ? 1 : -1;

      if (sortKey === "sensitivity") {
        return (a.sensitivityScore - b.sensitivityScore) * direction;
      }

      return a[sortKey].localeCompare(b[sortKey]) * direction;
    });
  }, [ascending, sortKey]);

  function updateSort(nextKey: SortKey) {
    if (nextKey === sortKey) {
      setAscending((current) => !current);
      return;
    }

    setSortKey(nextKey);
    setAscending(true);
  }

  return (
    <section className="medical-card">
      <p className="eyebrow">Diagnostic quantum-sensing comparison</p>
      <div className="metric-row">
        <span className="metric">
          <strong>wearable</strong>
          OPMs trade some sensitivity for movement and pediatric fit
        </span>
        <span className="metric">
          <strong>shielded room</strong>
          SQUIDs remain the field-sensitivity benchmark
        </span>
        <span className="metric">
          <strong>molecular signal</strong>
          hyperpolarized MRI converts spin order into metabolism
        </span>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table className="parameter-table" data-testid="diagnostic-comparison-table">
          <thead>
            <tr>
              {(Object.keys(labels) as SortKey[]).map((key) => (
                <th key={key}>
                  <button className="table-sort-button" onClick={() => updateSort(key)} type="button">
                    {labels[key]}
                    {sortKey === key ? ascending ? <ArrowDownAZ aria-hidden="true" /> : <ArrowUpAZ aria-hidden="true" /> : null}
                  </button>
                </th>
              ))}
              <th>Quantum principle</th>
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row) => (
              <tr key={row.modality}>
                <td>{row.modality}</td>
                <td className="mono">{row.sensitivity}</td>
                <td>{row.setting}</td>
                <td>{row.clinicalRole}</td>
                <td>{row.principle}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
