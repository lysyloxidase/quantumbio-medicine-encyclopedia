import { TierBadge } from "@/components/content/TierBadge";
import type { TimelineRecord } from "@/lib/types";

interface TimelineEventProps {
  event: TimelineRecord;
}

export function TimelineEvent({ event }: TimelineEventProps) {
  return (
    <article className="timeline-event tier-content" data-tier={event.tier}>
      <div>
        <strong className="mono">{event.year}</strong>
      </div>
      <div>
        <div className="article-meta">
          <TierBadge tier={event.tier} justification="Timeline events inherit the tier of the evidence they most directly support." />
        </div>
        <h3>{event.title}</h3>
        <p>{event.description}</p>
      </div>
    </article>
  );
}
