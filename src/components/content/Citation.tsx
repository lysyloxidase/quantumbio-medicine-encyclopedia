"use client";

import { useEffect, useState } from "react";

interface CitationProps {
  doi: string;
  label?: string;
}

type VerificationState = "checking" | "verified" | "error";

export function Citation({ doi, label }: CitationProps) {
  const [state, setState] = useState<VerificationState>("checking");
  const [title, setTitle] = useState<string>("CrossRef verification pending");
  const [abstract, setAbstract] = useState<string>("");

  useEffect(() => {
    let active = true;

    async function verifyDoi() {
      try {
        const response = await fetch(`https://api.crossref.org/works/${encodeURIComponent(doi)}`, {
          headers: { Accept: "application/json" }
        });

        if (!response.ok) {
          throw new Error(`CrossRef returned ${response.status}`);
        }

        const payload = (await response.json()) as {
          message?: { title?: string[]; abstract?: string };
        };

        if (!active) {
          return;
        }

        setState("verified");
        setTitle(payload.message?.title?.[0] ?? "DOI verified by CrossRef");
        setAbstract(payload.message?.abstract?.replace(/<[^>]*>/g, "") ?? "");
      } catch {
        if (!active) {
          return;
        }

        setState("error");
        setTitle("DOI could not be verified by CrossRef");
      }
    }

    void verifyDoi();

    return () => {
      active = false;
    };
  }, [doi]);

  return (
    <span className="citation" tabIndex={0}>
      <span className={`status-dot ${state === "verified" ? "ok" : state === "error" ? "error" : ""}`} aria-hidden="true" />{" "}
      {label ?? doi}
      <span className="citation-card" role="tooltip">
        <strong>{title}</strong>
        <br />
        <span className="mono">doi:{doi}</span>
        {abstract ? <p>{abstract.slice(0, 320)}</p> : null}
      </span>
    </span>
  );
}
