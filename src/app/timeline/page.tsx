import { TimelineEvent } from "@/components/content/TimelineEvent";
import { timeline } from "@/lib/data";

export default function TimelinePage() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Timeline</p>
        <h1>1953 to 2026</h1>
        <p className="lede">Milestones that shaped medicine-facing quantum biology.</p>
      </header>
      <section className="timeline-list">
        {timeline.map((event) => (
          <TimelineEvent event={event} key={`${event.year}-${event.title}`} />
        ))}
      </section>
    </main>
  );
}
