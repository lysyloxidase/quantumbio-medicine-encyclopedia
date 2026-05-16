const sensors = [
  { name: "MRI", sensitivity: 72 },
  { name: "NV diamond", sensitivity: 88 },
  { name: "OPM-MEG", sensitivity: 81 },
  { name: "Fluorescence lifetime", sensitivity: 66 }
];

export function DOSensitivity() {
  return (
    <section className="medical-card">
      <p className="eyebrow">Sensor comparison</p>
      <div className="grid">
        {sensors.map((sensor) => (
          <div key={sensor.name}>
            <div className="article-meta">
              <strong>{sensor.name}</strong>
              <span className="mono">{sensor.sensitivity}</span>
            </div>
            <div style={{ height: 10, borderRadius: 8, background: "rgba(148,163,184,0.16)", overflow: "hidden" }}>
              <div style={{ width: `${sensor.sensitivity}%`, height: "100%", background: "var(--cyan-500)" }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
