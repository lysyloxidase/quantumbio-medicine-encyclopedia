"use client";

import { ArrowDownAZ, ArrowUpAZ } from "lucide-react";
import { useMemo, useState } from "react";
import { Citation } from "@/components/content/Citation";
import { TierBadge } from "@/components/content/TierBadge";
import type { DecisiveStudyRecord, EvidenceTier, MedicalSpecialty } from "@/lib/types";

type SortKey = "section" | "phenomenon" | "year" | "domain" | "tier";

interface DecisiveStudiesTableProps {
  studies: DecisiveStudyRecord[];
}

const labels: Record<SortKey, string> = {
  section: "Entry",
  phenomenon: "Phenomenon",
  year: "Year",
  domain: "Specialty",
  tier: "Tier"
};

function uniqueSorted<T extends string | number>(values: T[]) {
  return Array.from(new Set(values)).sort((a, b) => String(a).localeCompare(String(b), undefined, { numeric: true }));
}

export function DecisiveStudiesTable({ studies }: DecisiveStudiesTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("section");
  const [ascending, setAscending] = useState(true);
  const [phenomenon, setPhenomenon] = useState("all");
  const [tier, setTier] = useState<"all" | EvidenceTier>("all");
  const [year, setYear] = useState<"all" | number>("all");
  const [specialty, setSpecialty] = useState<"all" | MedicalSpecialty>("all");

  const filters = useMemo(
    () => ({
      phenomena: uniqueSorted(studies.map((study) => study.phenomenon)),
      years: uniqueSorted(studies.map((study) => study.year)).reverse(),
      specialties: uniqueSorted(studies.map((study) => study.domain))
    }),
    [studies]
  );

  const filteredStudies = useMemo(() => {
    return studies
      .filter((study) => phenomenon === "all" || study.phenomenon === phenomenon)
      .filter((study) => tier === "all" || study.tier === tier)
      .filter((study) => year === "all" || study.year === year)
      .filter((study) => specialty === "all" || study.domain === specialty)
      .sort((a, b) => {
        const direction = ascending ? 1 : -1;

        if (sortKey === "year" || sortKey === "tier") {
          return (a[sortKey] - b[sortKey]) * direction;
        }

        return String(a[sortKey]).localeCompare(String(b[sortKey]), undefined, { numeric: true }) * direction;
      });
  }, [ascending, phenomenon, sortKey, specialty, studies, tier, year]);

  function updateSort(nextKey: SortKey) {
    if (nextKey === sortKey) {
      setAscending((current) => !current);
      return;
    }

    setSortKey(nextKey);
    setAscending(true);
  }

  return (
    <section className="grid">
      <div className="filter-row" aria-label="Decisive studies filters">
        <label>
          Phenomenon
          <select aria-label="Filter by phenomenon" onChange={(event) => setPhenomenon(event.target.value)} value={phenomenon}>
            <option value="all">All phenomena</option>
            {filters.phenomena.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          Tier
          <select aria-label="Filter by tier" onChange={(event) => setTier(event.target.value === "all" ? "all" : (Number(event.target.value) as EvidenceTier))} value={tier}>
            <option value="all">All tiers</option>
            <option value={1}>Tier 1</option>
            <option value={2}>Tier 2</option>
            <option value={3}>Tier 3</option>
          </select>
        </label>
        <label>
          Year
          <select aria-label="Filter by year" onChange={(event) => setYear(event.target.value === "all" ? "all" : Number(event.target.value))} value={year}>
            <option value="all">All years</option>
            {filters.years.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          Specialty
          <select aria-label="Filter by medical specialty" onChange={(event) => setSpecialty(event.target.value as "all" | MedicalSpecialty)} value={specialty}>
            <option value="all">All specialties</option>
            {filters.specialties.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="article-meta">
        <span className="tier-badge" data-testid="decisive-study-count">
          {filteredStudies.length} of {studies.length} decisive studies
        </span>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table className="parameter-table" data-testid="decisive-studies-table">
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
              <th>Study</th>
              <th>DOI</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudies.map((study) => (
              <tr className="tier-content" data-tier={study.tier} key={study.section}>
                <td className="mono">{study.section}</td>
                <td>{study.phenomenon}</td>
                <td className="mono">{study.year}</td>
                <td>{study.domain}</td>
                <td>
                  <TierBadge tier={study.tier} justification={study.finding} />
                </td>
                <td>
                  <strong>{study.title}</strong>
                  <p>{study.why_decisive}</p>
                </td>
                <td>
                  <Citation doi={study.doi} label={study.doi} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
