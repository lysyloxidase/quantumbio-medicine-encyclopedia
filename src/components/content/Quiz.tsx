"use client";

import { useMemo, useState } from "react";

interface QuizProps {
  topic: string;
}

const questions = [
  {
    prompt: "Which evidence tier is reserved for clinically robust or directly measured mechanisms?",
    options: ["Tier 1", "Tier 2", "Tier 3"],
    answer: "Tier 1"
  },
  {
    prompt: "What measurement most directly supports a tunneling claim in enzyme chemistry?",
    options: ["Kinetic isotope effect", "Resting membrane potential", "Blood pressure"],
    answer: "Kinetic isotope effect"
  },
  {
    prompt: "Which quantity sets the Larmor frequency in MRI?",
    options: ["Static magnetic field", "Ligand pKa", "Barrier width"],
    answer: "Static magnetic field"
  }
];

export function Quiz({ topic }: QuizProps) {
  const [selected, setSelected] = useState<Record<number, string>>({});
  const score = useMemo(
    () => questions.filter((question, index) => selected[index] === question.answer).length,
    [selected]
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
          </fieldset>
        ))}
      </div>
      <p>
        Score: {score}/{questions.length}
      </p>
    </section>
  );
}
