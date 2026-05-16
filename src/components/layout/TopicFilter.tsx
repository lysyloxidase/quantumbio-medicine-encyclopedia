"use client";

import { ListFilter, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { MedicalSpecialty } from "@/lib/types";

interface TopicFilterProps {
  specialties: MedicalSpecialty[];
}

export function TopicFilter({ specialties }: TopicFilterProps) {
  const [activeSpecialty, setActiveSpecialty] = useState<MedicalSpecialty | "all">("all");

  useEffect(() => {
    if (activeSpecialty === "all") {
      delete document.documentElement.dataset.specialtyFilter;
      return;
    }

    document.documentElement.dataset.specialtyFilter = activeSpecialty;
  }, [activeSpecialty]);

  return (
    <div className="filters" aria-label="Medical specialty filter">
      <ListFilter aria-hidden="true" size={16} />
      {specialties.map((specialty) => (
        <button
          aria-label={`Show ${specialty}`}
          aria-pressed={activeSpecialty === specialty}
          className={`filter-button ${activeSpecialty === specialty ? "active" : ""}`}
          key={specialty}
          onClick={() => setActiveSpecialty(specialty)}
          type="button"
        >
          {specialty}
        </button>
      ))}
      <button
        aria-label="Show all specialties"
        aria-pressed={activeSpecialty === "all"}
        className={`filter-button ${activeSpecialty === "all" ? "active" : ""}`}
        onClick={() => setActiveSpecialty("all")}
        title="Show all specialties"
        type="button"
      >
        <X aria-hidden="true" />
      </button>
    </div>
  );
}
