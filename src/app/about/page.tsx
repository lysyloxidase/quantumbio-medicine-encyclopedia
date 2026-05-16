import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About And Caveats | QuantumBio Medicine",
  description: "Mandatory caveats and evidence policy for the QuantumBio in Medicine Encyclopedia."
};

const caveats = [
  "This is an EDUCATIONAL RESOURCE. NOT medical advice or investment guidance. NOT treatment recommendations. Consult licensed clinicians.",
  "Quantum biology in medicine is a real but UNEVEN field. Strongest where already industrialized or clinically established; least certain where awaiting decisive clinical trials.",
  "Tier classification reflects literature consensus, NOT clinical indication or product endorsement.",
  "NO commercial products, startups, or companies are endorsed. Information is sourced from primary academic literature.",
  "Decoherence calculations from Tegmark 2000 apply to MESOSCOPIC POSITION superpositions, NOT automatically to relevant biological degrees of freedom such as spin coherences, protected excitons, or proton coordinates.",
  "Single-cell foundation models for predicting drug response in patient tissue REMAIN EXPERIMENTAL and should NOT inform clinical decisions."
];

export default function AboutPage() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">About</p>
        <h1>Evidence before excitement.</h1>
        <p className="lede">This encyclopedia separates robust quantum medicine from plausible mechanisms and speculative frontier claims.</p>
      </header>
      <section className="grid two">
        {caveats.map((caveat) => (
          <article className="medical-card" key={caveat}>
            <p>{caveat}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
