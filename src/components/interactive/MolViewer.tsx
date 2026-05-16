"use client";

import { useEffect, useRef, useState } from "react";

interface MolViewerProps {
  pdbPath?: string;
}

export function MolViewer({ pdbPath = "/structures/6PU0.pdb" }: MolViewerProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState("Loading cryptochrome 4 structure");

  useEffect(() => {
    let disposed = false;

    async function renderStructure() {
      const host = hostRef.current;
      if (!host) {
        return;
      }

      const started = performance.now();
      try {
        const [molModule, response] = await Promise.all([import("3dmol"), fetch(pdbPath)]);
        const pdb = await response.text();
        if (disposed) {
          return;
        }

        const api = molModule.default;
        const viewer = api.createViewer(host, { backgroundColor: "#050b16" });
        viewer.addModel(pdb, "pdb");
        viewer.setStyle({}, { cartoon: { color: "spectrum" } });
        viewer.zoomTo();
        viewer.render();
        const elapsed = Math.round(performance.now() - started);
        setStatus(`Rendered PDB 6PU0 in ${elapsed} ms`);
      } catch {
        if (!disposed) {
          setStatus("Structure viewer unavailable");
        }
      }
    }

    void renderStructure();

    return () => {
      disposed = true;
      if (hostRef.current) {
        hostRef.current.innerHTML = "";
      }
    };
  }, [pdbPath]);

  return (
    <section className="viz-panel">
      <p className="eyebrow">Molecular viewer</p>
      <div
        aria-label="Interactive molecular viewer for cryptochrome 4 PDB 6PU0"
        className="mol-viewer"
        ref={hostRef}
        role="application"
        tabIndex={0}
      />
      <p className="mol-status">{status}</p>
    </section>
  );
}
