"use client";

import { ArrowDownAZ, ArrowUpAZ } from "lucide-react";
import { useMemo, useState } from "react";

type SortKey = "packageName" | "capability" | "medicalUse";

interface ToolboxRow {
  packageName: string;
  capability: string;
  medicalUse: string;
}

const rows: ToolboxRow[] = [
  {
    packageName: "QuTiP",
    capability: "Lindblad, HEOM via qutip-bofin, stochastic master equations",
    medicalUse: "RPM modeling, ROS yield prediction, Posner spin dynamics"
  },
  {
    packageName: "Spinach",
    capability: "Liouville-space spin dynamics for large systems",
    medicalUse: "Radical-pair chemistry, EPR, ENDOR, and NMR simulation"
  },
  {
    packageName: "MolSpin",
    capability: "Radical-pair propagation with explicit hyperfine sampling",
    medicalUse: "Cryptochrome modeling at biological scale"
  },
  {
    packageName: "OpenMolcas",
    capability: "CASSCF, CASPT2, RASSCF, and RASPT2",
    medicalUse: "Excited states of PDT photosensitizers and rhodopsin conical intersections"
  },
  {
    packageName: "ORCA",
    capability: "DFT, CASSCF/NEVPT2, and DLPNO-CCSD(T)",
    medicalUse: "Drug-metabolism redox steps and ferryl-oxo Compound I"
  },
  {
    packageName: "Gaussian/Q-Chem/Psi4",
    capability: "Mainstream quantum chemistry workflows",
    medicalUse: "Pharmacophore property prediction and ligand electrostatics"
  },
  {
    packageName: "CP2K/TeraChem/NWChem",
    capability: "DFT-MD and hybrid QM/MM",
    medicalUse: "Enzyme tunneling and PIMD-KIE pharmacology"
  },
  {
    packageName: "i-PI/DL-POLY-Quantum",
    capability: "Path-integral molecular dynamics wrappers",
    medicalUse: "Nuclear quantum effects in drug binding"
  },
  {
    packageName: "AMBER/GROMACS plus ORCA/Q-Chem QM/MM",
    capability: "Hybrid classical MD and quantum active-site modeling",
    medicalUse: "P450 hydroxylation and polymerase fidelity"
  },
  {
    packageName: "PySCF",
    capability: "Open-source post-HF and multireference methods",
    medicalUse: "Photosensitizer design pipelines"
  },
  {
    packageName: "ADF",
    capability: "Relativistic DFT and ZORA",
    medicalUse: "Heavy-atom drug pharmacokinetics and spin-orbit ISC"
  },
  {
    packageName: "DALTON",
    capability: "Multiconfigurational and spin-orbit methods",
    medicalUse: "PDT triplet-yield engineering"
  }
];

const labels: Record<SortKey, string> = {
  packageName: "Package",
  capability: "Capability",
  medicalUse: "Medical Use"
};

export function ComputationalToolboxTable() {
  const [sortKey, setSortKey] = useState<SortKey>("packageName");
  const [ascending, setAscending] = useState(true);

  const sortedRows = useMemo(() => {
    return [...rows].sort((a, b) => a[sortKey].toLowerCase().localeCompare(b[sortKey].toLowerCase()) * (ascending ? 1 : -1));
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
      <p className="eyebrow">Comprehensive package reference</p>
      <div style={{ overflowX: "auto" }}>
        <table className="parameter-table" data-testid="computational-toolbox-table">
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
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row) => (
              <tr key={row.packageName}>
                <td>
                  <strong>{row.packageName}</strong>
                </td>
                <td>{row.capability}</td>
                <td>{row.medicalUse}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
