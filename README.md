# QuantumBio in Medicine Encyclopedia

QuantumBio in Medicine Encyclopedia is a Next.js knowledge base for medicine-facing quantum biology. It separates established clinical quantum technologies from plausible biological mechanisms and speculative frontier claims using an explicit three-tier evidence system.

## What Is Inside

- Foundations for tunneling, coherence, entanglement, spin, open systems, ENAQT, macromolecule models, and decoherence.
- Twenty-four medical application modules across oncology, neurology, ophthalmology, pharmacology, mitochondrial medicine, diagnostics, immunology, aging, and infectious disease.
- Interactive visual tools for WKB tunneling, kinetic isotope effects, radical-pair ROS, Marcus electron transfer, singlet oxygen yield, BNCT, conical intersections, hyperfine compass physics, Posner dynamics, and more.
- Part III computational toolbox table for QuTiP, Spinach, MolSpin, OpenMolcas, ORCA, PySCF, ADF, DALTON, QM/MM, and path-integral workflows.
- Part IV 26-entry decisive studies table with sorting and filters by phenomenon, tier, year, and medical specialty.
- Part V six controversy panels with citations on both sides of each debate.
- Part VI nine-equation KaTeX appendix with physical interpretation and medical relevance.
- 1953 to 2026 timeline, 200+ term glossary with cross-links, and adaptive quiz routes.

## Evidence Tiers

| Tier | Meaning | Examples |
|---|---|---|
| Tier 1 | Robust clinical, industrialized, or directly measured mechanisms | MRI, PDT, BNCT, rhodopsin photochemistry, CYP450 KIEs, OPM/NV sensing |
| Tier 2 | Plausible mechanisms with partial biological support | DNA proton tunneling in vivo, radical-pair ROS therapy windows, photobiomodulation mechanisms |
| Tier 3 | Speculative claims awaiting decisive tests | non-trivial receptor coherence, quantum telomere claims, broad consciousness claims |

## Local Development

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Then open:

```text
http://127.0.0.1:3000
```

If port 3000 is busy:

```bash
npm run dev -- --hostname 127.0.0.1 --port 3001
```

## Quality Commands

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run quality
```

## Repository Notes

- Version: `1.0.0`
- Default branch: `main`
- Release tag: `v1.0.0`
- Owner: `lysyloxidase`

## Caveats

Every page includes the required educational and clinical caveats: "Educational resource. NOT medical advice or investment guidance." This is also not treatment guidance or product endorsement.

Quantum biology in medicine is a real but uneven field. The strongest claims are where quantum physics is already clinical or directly measured; the weakest claims are where mechanisms await decisive clinical tests.
