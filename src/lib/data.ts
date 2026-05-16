import controversiesRaw from "@/data/controversies.json";
import decisiveRaw from "@/data/decisive-studies.json";
import glossaryRaw from "@/data/glossary.json";
import parametersRaw from "@/data/parameters.json";
import phenomenaRaw from "@/data/phenomena.json";
import timelineRaw from "@/data/timeline.json";
import type {
  Controversy,
  DecisiveStudyRecord,
  GlossaryRecord,
  MedicalPhenomenon,
  MedicalSpecialty,
  ParameterRecord,
  TimelineRecord
} from "@/lib/types";

export const phenomena = phenomenaRaw as MedicalPhenomenon[];
export const decisiveStudies = decisiveRaw as DecisiveStudyRecord[];
export const controversies = controversiesRaw as Controversy[];
export const timeline = timelineRaw as TimelineRecord[];
export const parameters = parametersRaw as ParameterRecord[];
export const glossary = glossaryRaw as GlossaryRecord[];

export const foundationSlugs = [
  "tunneling",
  "coherence",
  "entanglement",
  "spin",
  "open-systems",
  "enaqt",
  "macromolecule-models",
  "decoherence"
];

export const applicationSlugs = [
  "dna-tunneling",
  "rpm-ros",
  "pdt",
  "bnct",
  "orch-or-anesthesia",
  "lithium-posner",
  "consciousness",
  "tryptophan-superradiance",
  "magnetic-eeg",
  "neurotransmitters",
  "rhodopsin-ci",
  "retinal-diseases",
  "cyp450-tunneling",
  "deuterated-drugs",
  "mitochondrial",
  "magnetic-therapy",
  "photobiomodulation",
  "cardiology",
  "immunology",
  "diagnostics",
  "quantum-drug-design",
  "misfolding",
  "aging",
  "antimicrobials"
];

export const specialties: MedicalSpecialty[] = [
  "Oncology",
  "Neurology",
  "Ophthalmology",
  "Pharmacology",
  "Mitochondrial Medicine",
  "Physical Medicine",
  "Cardiology",
  "Immunology",
  "Diagnostics",
  "Protein Medicine",
  "Geriatrics",
  "Infectious Disease"
];

export function getPhenomenon(slug: string): MedicalPhenomenon {
  const phenomenon = phenomena.find((item) => item.slug === slug);

  if (!phenomenon) {
    throw new Error(`Unknown phenomenon slug: ${slug}`);
  }

  return phenomenon;
}

export function getPhenomenaBySpecialty(specialty: MedicalSpecialty): MedicalPhenomenon[] {
  return phenomena.filter((item) => item.medical_specialty === specialty);
}

export function getFoundationPhenomena(): MedicalPhenomenon[] {
  return foundationSlugs.map(getPhenomenon);
}

export function getApplicationPhenomena(): MedicalPhenomenon[] {
  return applicationSlugs.map(getPhenomenon);
}

export function slugToQuizTopic(slug: string): string {
  return slug.replaceAll("-", " ");
}
