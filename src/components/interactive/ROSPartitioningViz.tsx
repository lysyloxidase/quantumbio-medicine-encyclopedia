"use client";

import { useMemo, useState } from "react";

export function ROSPartitioningViz() {
  const [field, setField] = useState(50);
  const [oxygen, setOxygen] = useState(0.7);
  const partition = useMemo(() => {
    const singlet = Math.min(0.92, 0.42 + oxygen * 0.32 + Math.sin(field / 38) * 0.08);
    const superoxide = Math.max(0.04, 1 - singlet);
    return { singlet, superoxide };
  }, [field, oxygen]);

  return (
    <section className="viz-panel">
      <p className="eyebrow">ROS partitioning</p>
      <div className="viz-stage" style={{ padding: 24 }}>
        <div style={{ display: "grid", gap: 14 }}>
          <div>
            <strong>Singlet pathway</strong>
            <div style={{ height: 28, borderRadius: 8, background: "rgba(148,163,184,0.16)", overflow: "hidden" }}>
              <div style={{ width: `${partition.singlet * 100}%`, height: "100%", background: "var(--emerald-500)" }} />
            </div>
          </div>
          <div>
            <strong>Superoxide pathway</strong>
            <div style={{ height: 28, borderRadius: 8, background: "rgba(148,163,184,0.16)", overflow: "hidden" }}>
              <div style={{ width: `${partition.superoxide * 100}%`, height: "100%", background: "var(--amber-500)" }} />
            </div>
          </div>
        </div>
      </div>
      <div className="control-grid">
        <label>
          Field microtesla
          <input max="200" min="0" onChange={(event) => setField(Number(event.target.value))} type="range" value={field} />
        </label>
        <label>
          Oxygen fraction
          <input max="1" min="0.05" onChange={(event) => setOxygen(Number(event.target.value))} step="0.01" type="range" value={oxygen} />
        </label>
      </div>
    </section>
  );
}
