export interface EquationReference {
  name: string;
  latex: string;
  interpretation: string;
  medicalLink: string;
}

export const equations: EquationReference[] = [
  {
    name: "WKB tunneling",
    latex: "T \\approx \\exp\\left[-\\frac{2}{\\hbar}\\int_{x_1}^{x_2}\\sqrt{2m(V(x)-E)}\\,dx\\right]",
    interpretation: "Transmission falls exponentially with barrier width and with the square root of particle mass, which is why hydrogen and deuterium can behave very differently.",
    medicalLink: "Used in DNA proton transfer, CYP450 hydrogen abstraction, and isotope-aware pharmacology in sections M1, M13, and M14."
  },
  {
    name: "Lindblad master equation",
    latex: "\\frac{d\\rho}{dt}=-\\frac{i}{\\hbar}[H,\\rho]+\\sum_k\\left(L_k\\rho L_k^\\dagger-\\frac{1}{2}\\{L_k^\\dagger L_k,\\rho\\}\\right)",
    interpretation: "The density matrix evolves under coherent Hamiltonian dynamics plus dissipative environmental channels.",
    medicalLink: "Used for open-system DNA tunneling, radical-pair ROS models, and Posner spin dynamics in sections M1, M2, M6, and M16."
  },
  {
    name: "Radical-pair Hamiltonian",
    latex: "H_{RP}=\\sum_i g_i\\mu_B\\mathbf{B}\\cdot\\mathbf{S}_i+\\sum_{i,n}\\mathbf{S}_i\\cdot\\mathbf{A}_{i,n}\\cdot\\mathbf{I}_{i,n}+J\\mathbf{S}_A\\cdot\\mathbf{S}_B+\\mathbf{S}_A\\cdot\\mathbf{D}\\cdot\\mathbf{S}_B",
    interpretation: "Zeeman, hyperfine, exchange, and dipolar terms govern singlet-triplet mixing in a radical pair.",
    medicalLink: "Controls magnetic ROS partitioning, cryptochrome magnetoreception, and weak-field therapy models in sections M2, M9, and M16."
  },
  {
    name: "Haberkorn singlet yield",
    latex: "\\Phi_S=k_S\\int_0^\\infty \\mathrm{Tr}\\left(\\hat{P}_S\\rho(t)\\right)\\,dt",
    interpretation: "The singlet product yield is the time-integrated singlet population weighted by recombination rate.",
    medicalLink: "Maps spin dynamics to biochemical products such as H2O2 versus O2*- in oncology, immunology, and magnetic-field biology."
  },
  {
    name: "Marcus electron-transfer rate",
    latex: "k_{ET}=\\frac{2\\pi}{\\hbar}|H_{DA}|^2\\frac{1}{\\sqrt{4\\pi\\lambda k_BT}}\\exp\\left[-\\frac{(\\Delta G^\\circ+\\lambda)^2}{4\\lambda k_BT}\\right]",
    interpretation: "Electron-transfer rates peak near activationless driving force and decay with donor-acceptor coupling.",
    medicalLink: "Used for mitochondrial Complex I/III/IV, cardiac energetics, aging electron leak, and quinone antimicrobial design in sections M15, M18, M23, and M24."
  },
  {
    name: "Dicke superradiant rate",
    latex: "\\Gamma_{super}=N\\Gamma_0",
    interpretation: "In the ideal Dicke limit, N phase-aligned transition dipoles emit collectively faster than one isolated dipole.",
    medicalLink: "Frames tryptophan superradiance hypotheses in microtubules, neurodegeneration, and receptor photophysics in sections M5 and M8."
  },
  {
    name: "Singlet-triplet interconversion frequency",
    latex: "\\omega_{ST}\\approx \\frac{\\Delta E_{ST}}{\\hbar}\\approx \\frac{|g|\\mu_B B+A_{hf}}{\\hbar}",
    interpretation: "Magnetic field and hyperfine couplings set the characteristic frequency for singlet-triplet mixing.",
    medicalLink: "Explains why MHz Zeeman windows differ from GHz telecom frequencies in sections M2, M9, and M16."
  },
  {
    name: "Semi-classical kinetic isotope effect",
    latex: "\\mathrm{KIE}_{sc}=\\frac{k_H}{k_D}\\approx \\exp\\left[-\\frac{\\Delta G_H^\\ddagger-\\Delta G_D^\\ddagger}{RT}\\right]",
    interpretation: "Zero-point-energy differences can produce modest isotope effects, but very large primary KIEs usually indicate tunneling or gating.",
    medicalLink: "Used to judge CYP450 tunneling, deuterated drugs, and isotope-sensitive tracers in sections M13, M14, and M22."
  },
  {
    name: "ENAQT efficiency curve",
    latex: "\\eta(\\gamma)\\approx \\eta_{max}\\exp\\left[-\\frac{\\left(\\ln(\\gamma/\\gamma_{opt})\\right)^2}{2\\sigma^2}\\right]",
    interpretation: "Transport can be poor at zero dephasing, optimized at intermediate dephasing, and frozen by the Zeno limit at high dephasing.",
    medicalLink: "A schematic model for photoprotection, photosensitizer design, and environment-assisted transport ideas in sections M3, M8, and the ENAQT foundation."
  }
];
