"use client";

import { startTransition, useState } from "react";
import type { Event } from "@/lib/federation-content";
import { eventFilters } from "@/lib/federation-content";
import { EventCard } from "./sections";

export function EventsBoard({ events }: { events: Event[] }) {
  const [filter, setFilter] = useState<(typeof eventFilters)[number]>("All");

  const visible = events.filter((event) => {
    if (filter === "All") return true;
    if (filter === "Flagship") return event.track === "Flagship";
    return event.status === filter;
  });

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {eventFilters.map((option) => (
          <button
            key={option}
            className={`rounded-full px-4 py-2 font-label text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
              filter === option
                ? "bg-primary text-white"
                : "border border-[rgba(26,34,51,0.12)] bg-white/70 text-foreground"
            }`}
            onClick={() => startTransition(() => setFilter(option))}
            type="button"
          >
            {option}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {visible.map((event) => (
          <EventCard key={event.slug} event={event} />
        ))}
      </div>
    </div>
  );
}
