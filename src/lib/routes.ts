export const phenomenonRoutes: Record<string, string> = {
  tunneling: "/foundations/tunneling",
  coherence: "/foundations/coherence",
  entanglement: "/foundations/entanglement",
  spin: "/foundations/spin",
  "open-systems": "/foundations/open-systems",
  enaqt: "/foundations/enaqt",
  "macromolecule-models": "/foundations/macromolecule-models",
  decoherence: "/foundations/decoherence",
  "dna-tunneling": "/applications/oncology/dna-tunneling",
  "rpm-ros": "/applications/oncology/rpm-ros",
  pdt: "/applications/oncology/pdt",
  bnct: "/applications/oncology/bnct",
  "orch-or-anesthesia": "/applications/neurology/orch-or-anesthesia",
  "lithium-posner": "/applications/neurology/lithium-posner",
  consciousness: "/applications/neurology/consciousness",
  "tryptophan-superradiance": "/applications/neurology/tryptophan-superradiance",
  "magnetic-eeg": "/applications/neurology/magnetic-eeg",
  neurotransmitters: "/applications/neurology/neurotransmitters",
  "rhodopsin-ci": "/applications/ophthalmology/rhodopsin-ci",
  "retinal-diseases": "/applications/ophthalmology/retinal-diseases",
  "cyp450-tunneling": "/applications/pharmacology/cyp450-tunneling",
  "deuterated-drugs": "/applications/pharmacology/deuterated-drugs",
  "quantum-drug-design": "/applications/pharmacology/quantum-drug-design",
  mitochondrial: "/applications/mitochondrial",
  "magnetic-therapy": "/applications/magnetic-therapy",
  photobiomodulation: "/applications/photobiomodulation",
  cardiology: "/applications/cardiology",
  immunology: "/applications/immunology",
  diagnostics: "/applications/diagnostics",
  misfolding: "/applications/misfolding",
  aging: "/applications/aging",
  antimicrobials: "/applications/antimicrobials"
};

export function getPhenomenonHref(slug: string): string {
  return phenomenonRoutes[slug] ?? `/applications/${slug}`;
}
