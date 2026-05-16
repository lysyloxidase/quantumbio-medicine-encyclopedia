import type { Metadata } from "next";
import { TimelineEvent } from "@/components/content/TimelineEvent";
import { timeline } from "@/lib/data";

export const metadata: Metadata = {
  title: "Timeline | QuantumBio Medicine",
  description: "1953 to 2026 timeline of medicine-facing quantum biology milestones."
};

export default function TimelinePage() {
  return (
    <main className="page-shell">
      <header className="article-header">
        <p className="eyebrow">Timeline</p>
        <h1>1953 to 2026</h1>
        <p className="lede">Milestones that shaped medicine-facing quantum biology.</p>
      </header>
      <section aria-label={`${timeline.length} timeline events`} className="timeline-list" data-testid="timeline-event-list">
        {timeline.map((event) => (
          <TimelineEvent event={event} key={`${event.year}-${event.title}`} />
        ))}
      </section>
    </main>
  );
}
