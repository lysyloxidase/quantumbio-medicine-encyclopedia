"use client";

import { useMemo, useState } from "react";

interface QuizProps {
  topic: string;
}

interface QuizQuestion {
  prompt: string;
  options: string[];
  answer: string;
  explainer: string;
}

const sharedQuestions: QuizQuestion[] = [
  {
    prompt: "Which evidence tier is reserved for clinically robust or directly measured mechanisms?",
    options: ["Tier 1", "Tier 2", "Tier 3"],
    answer: "Tier 1",
    explainer: "Tier 1 is used for robust clinical, industrialized, or directly measured mechanisms."
  },
  {
    prompt: "What measurement most directly supports a tunneling claim in enzyme chemistry?",
    options: ["Kinetic isotope effect", "Resting membrane potential", "Blood pressure"],
    answer: "Kinetic isotope effect",
    explainer: "Primary H/D kinetic isotope effects above the semi-classical range are the classic experimental fingerprint."
  },
  {
    prompt: "Which quantity sets the Larmor frequency in MRI?",
    options: ["Static magnetic field", "Ligand pKa", "Barrier width"],
    answer: "Static magnetic field",
    explainer: "The Larmor frequency is omega0 = gamma B0, so the static field sets the precession frequency."
  },
  {
    prompt: "What does a red-tier claim mean in this encyclopedia?",
    options: ["Speculative pending decisive evidence", "FDA-approved", "Mathematically impossible"],
    answer: "Speculative pending decisive evidence",
    explainer: "Red tier does not mean impossible; it means the medical claim lacks decisive supporting evidence."
  },
  {
    prompt: "What caveat applies to Tegmark's 2000 decoherence calculation?",
    options: ["It targets mesoscopic position superpositions", "It rules out MRI", "It measures singlet oxygen"],
    answer: "It targets mesoscopic position superpositions",
    explainer: "The calculation constrains mesoscopic position superpositions, not protected spins, proton coordinates, or all excitons."
  }
];

const topicQuestionBank: Record<string, QuizQuestion[]> = {
  "deuterated drugs": [
    {
      prompt: "What was the first FDA-approved deuterated medicine?",
      options: ["Deutetrabenazine", "Donafenib", "Porfimer sodium"],
      answer: "Deutetrabenazine",
      explainer: "Deutetrabenazine was the first FDA-approved deuterated drug, approved in 2017 for Huntington chorea and tardive dyskinesia."
    },
    {
      prompt: "Why can selective deuteration alter pharmacokinetics?",
      options: ["C-D bonds can slow selected metabolic cleavage steps", "Deuterium changes the drug's charge", "Deuterium blocks MRI entirely"],
      answer: "C-D bonds can slow selected metabolic cleavage steps",
      explainer: "The heavier isotope lowers zero-point energy and can slow the targeted bond-breaking step."
    }
  ],
  "orch or anesthesia": [
    {
      prompt: "Which result moved microtubule anesthesia claims toward yellow-tier testing?",
      options: ["Epothilone-B delayed loss of righting reflex", "BNCT approval", "MRI gradient encoding"],
      answer: "Epothilone-B delayed loss of righting reflex",
      explainer: "The eNeuro 2024 rat experiment is a causal in-vivo microtubule-stabilizer test under isoflurane."
    },
    {
      prompt: "Which mainstream mechanisms still dominate anesthesia research?",
      options: ["Ion-channel, synaptic, and network mechanisms", "Only Posner molecules", "Only vitamin D photochemistry"],
      answer: "Ion-channel, synaptic, and network mechanisms",
      explainer: "Microtubule hypotheses must compete with strong receptor, synaptic, and systems neuroscience evidence."
    }
  ],
  "magnetic therapy": [
    {
      prompt: "Why is Cry4's mT in-vitro sensitivity not yet enough for Earth's field?",
      options: ["Earth's field is about 50 microtesla", "Earth's field is 7 tesla", "Cry4 has no radical pairs"],
      answer: "Earth's field is about 50 microtesla",
      explainer: "The key gap is millitesla in vitro versus geomagnetic microtesla sensitivity in vivo."
    },
    {
      prompt: "What mechanism is proposed to narrow the Cry4 sensitivity gap?",
      options: ["Driven-motion amplification", "Classical Faraday induction only", "BNCT neutron capture"],
      answer: "Driven-motion amplification",
      explainer: "Driven-motion theory argues that membrane-anchored radical motion can amplify angular sensitivity."
    }
  ],
  "cyp450 tunneling": [
    {
      prompt: "What P450cam isotope effect strongly indicates tunneling?",
      options: ["kH/kD greater than 50", "kH/kD equal to 1", "A pH shift of 0.1"],
      answer: "kH/kD greater than 50",
      explainer: "A KIE above the semi-classical limit around 7 indicates tunneling or strong gating."
    }
  ],
  "diagnostics": [
    {
      prompt: "Which clinical diagnostic platform uses Josephson tunneling?",
      options: ["SQUID-MEG/MCG", "PDT", "CYP450"],
      answer: "SQUID-MEG/MCG",
      explainer: "SQUID sensors rely on Josephson tunneling and remain benchmark biomagnetic detectors."
    }
  ]
};

function getQuestions(topic: string): QuizQuestion[] {
  const normalized = topic.toLowerCase();
  const specific = Object.entries(topicQuestionBank).find(([key]) => normalized.includes(key))?.[1] ?? [];
  return [...specific, ...sharedQuestions].slice(0, 7);
}

export function Quiz({ topic }: QuizProps) {
  const [selected, setSelected] = useState<Record<number, string>>({});
  const questions = useMemo(() => getQuestions(topic), [topic]);
  const score = useMemo(
    () => questions.filter((question, index) => selected[index] === question.answer).length,
    [questions, selected]
  );

  return (
    <section className="quiz-card">
      <p className="eyebrow">Quiz</p>
      <h2>{topic}</h2>
      <div className="grid">
        {questions.map((question, index) => (
          <fieldset className="surface" key={question.prompt} style={{ padding: 14 }}>
            <legend>{question.prompt}</legend>
            <div className="pill-row">
              {question.options.map((option) => (
                <button
                  className={`filter-button ${selected[index] === option ? "active" : ""}`}
                  key={option}
                  onClick={() => setSelected((current) => ({ ...current, [index]: option }))}
                  type="button"
                >
                  {option}
                </button>
              ))}
            </div>
            {selected[index] ? (
              <p aria-live="polite">
                <strong>{selected[index] === question.answer ? "Correct." : "Review."}</strong> {question.explainer}
              </p>
            ) : null}
          </fieldset>
        ))}
      </div>
      <p>
        Score: {score}/{questions.length}
      </p>
    </section>
  );
}
