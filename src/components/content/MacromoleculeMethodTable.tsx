"use client";

import { ArrowDownAZ, ArrowUpAZ } from "lucide-react";
import { useMemo, useState } from "react";

type SortKey = "method" | "scaling" | "medicalUse";

interface MethodRow {
  method: string;
  scaling: string;
  medicalUse: string;
}

const rows: MethodRow[] = [
  {
    method: "DFT/TDDFT",
    scaling: "O(N^3)-O(N^4)",
    medicalUse: "Drug-protein interactions, photosensitizer spectra"
  },
  {
    method: "CASSCF/CASPT2",
    scaling: "Combinatorial",
    medicalUse: "CI dynamics in retinal, porphyrins, hypericin"
  },
  {
    method: "QM/MM",
    scaling: "Depends",
    medicalUse: "Enzyme tunneling in P450 and DHFR, polymerase proton transfer"
  },
  {
    method: "PIMD/CMD/RPMD",
    scaling: "O(P*N)",
    medicalUse: "Nuclear quantum effects in H-bonds, pharmacokinetic KIEs"
  },
  {
    method: "HEOM",
    scaling: "Exp(bath)",
    medicalUse: "Radical pair dynamics, FMO-like systems, microtubule excitonics"
  },
  {
    method: "Surface hopping",
    scaling: "O(N^3) x trajectories",
    medicalUse: "Nonadiabatic conical-intersection dynamics"
  },
  {
    method: "Marcus/Beratan",
    scaling: "O(N)-O(N^2)",
    medicalUse: "Respiratory-chain electron-transfer rates"
  }
];

const labels: Record<SortKey, string> = {
  method: "Method",
  scaling: "Scaling",
  medicalUse: "Medical Use"
};

export function MacromoleculeMethodTable() {
  const [sortKey, setSortKey] = useState<SortKey>("method");
  const [ascending, setAscending] = useState(true);
  const sortedRows = useMemo(() => {
    return [...rows].sort((a, b) => {
      const direction = ascending ? 1 : -1;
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
      <p className="eyebrow">Macromolecule model table</p>
      <div style={{ overflowX: "auto" }}>
        <table className="parameter-table" data-testid="method-table">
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
              <tr key={row.method}>
                <td>{row.method}</td>
                <td className="mono">{row.scaling}</td>
                <td>{row.medicalUse}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
