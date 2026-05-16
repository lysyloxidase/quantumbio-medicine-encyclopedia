export type EvidenceTier = 1 | 2 | 3;

export type MedicalSpecialty =
  | "Foundations"
  | "Oncology"
  | "Neurology"
  | "Ophthalmology"
  | "Pharmacology"
  | "Mitochondrial Medicine"
  | "Physical Medicine"
  | "Cardiology"
  | "Immunology"
  | "Diagnostics"
  | "Protein Medicine"
  | "Geriatrics"
  | "Infectious Disease";

export type QuantumEffect = "tunneling" | "coherence" | "entanglement" | "spin" | "open_system";

export type TranslationStatus = "approved" | "trial" | "preclinical" | "theoretical";

export type TranslationTimeline = "near-term" | "mid-term" | "long-term";

export interface HeadlineParameter {
  name: string;
  value: string;
  uncertainty: string;
  source_doi: string;
  source_year: number;
}

export interface DecisiveStudy {
  title: string;
  authors: string;
  year: number;
  doi: string;
  finding: string;
}

export interface ClinicalTranslation {
  status: TranslationStatus;
  indications: string[];
  timeline: TranslationTimeline;
}

export interface MedicalPhenomenon {
  slug: string;
  section: string;
  name: string;
  medical_specialty: MedicalSpecialty;
  quantum_effect: QuantumEffect;
  tier: EvidenceTier;
  tier_justification: string;
  headline_parameter: HeadlineParameter;
  key_equation: string;
  decisive_studies: DecisiveStudy[];
  contradicting_evidence?: DecisiveStudy[];
  clinical_translation: ClinicalTranslation;
  computational_methods: string[];
  related_phenomena: string[];
}

export interface DecisiveStudyRecord extends DecisiveStudy {
  section: string;
  phenomenon: string;
  domain: MedicalSpecialty;
  tier: EvidenceTier;
  why_decisive: string;
}

export interface Controversy {
  slug: string;
  title: string;
  tier: EvidenceTier;
  pro: string[];
  contra: string[];
  pro_citations?: DecisiveStudy[];
  contra_citations?: DecisiveStudy[];
  citations: DecisiveStudy[];
}

export interface TimelineRecord {
  year: number;
  title: string;
  description: string;
  tier: EvidenceTier;
}

export interface ParameterRecord {
  name: string;
  value: string;
  uncertainty: string;
  units: string;
  doi: string;
  context: string;
}

export interface GlossaryRecord {
  term: string;
  definition: string;
  related: string[];
}
