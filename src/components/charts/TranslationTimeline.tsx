interface TranslationTimelineProps {
  near: number;
  mid: number;
  long: number;
}

export function TranslationTimeline({ near, mid, long }: TranslationTimelineProps) {
  const total = Math.max(near + mid + long, 1);
  const segments = [
    { label: "Near", value: near, color: "var(--emerald-500)" },
    { label: "Mid", value: mid, color: "var(--amber-500)" },
    { label: "Long", value: long, color: "var(--red-500)" }
  ];

  return (
    <section className="medical-card">
      <p className="eyebrow">Translation timeline</p>
      <div style={{ display: "flex", height: 18, overflow: "hidden", borderRadius: 8 }}>
        {segments.map((segment) => (
          <div
            aria-label={`${segment.label}: ${segment.value}`}
            key={segment.label}
            style={{ width: `${(segment.value / total) * 100}%`, background: segment.color }}
          />
        ))}
      </div>
      <div className="metric-row">
        {segments.map((segment) => (
          <span className="metric" key={segment.label}>
            <strong>{segment.value}</strong>
            {segment.label}
          </span>
        ))}
      </div>
    </section>
  );
}
