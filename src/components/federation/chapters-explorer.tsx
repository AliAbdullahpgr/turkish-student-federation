"use client";

import { startTransition, useDeferredValue, useState } from "react";
import type { Chapter } from "@/lib/federation-content";
import { chapterRegions } from "@/lib/federation-content";
import { ChapterCard } from "./sections";

export function ChaptersExplorer({ chapters }: { chapters: Chapter[] }) {
  const [region, setRegion] = useState<(typeof chapterRegions)[number]>("All");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const visible = chapters.filter((chapter) => {
    const byRegion = region === "All" || chapter.region === region;
    const text = `${chapter.name} ${chapter.city} ${chapter.summary} ${chapter.focus.join(" ")}`.toLowerCase();
    const byQuery = deferredQuery.trim() === "" || text.includes(deferredQuery.trim().toLowerCase());
    return byRegion && byQuery;
  });

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {chapterRegions.map((option) => (
            <button
              key={option}
              className={`rounded-full px-4 py-2 font-label text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                region === option
                  ? "bg-primary text-white"
                  : "border border-[rgba(26,34,51,0.12)] bg-white/70 text-foreground"
              }`}
              onClick={() => startTransition(() => setRegion(option))}
              type="button"
            >
              {option}
            </button>
          ))}
        </div>

        <label className="block lg:w-[22rem]">
          <span className="sr-only">Search chapters</span>
          <input
            className="h-12 w-full rounded-full border border-[rgba(26,34,51,0.12)] bg-white/72 px-5 text-sm text-foreground outline-none ring-0 transition-shadow focus:shadow-[0_0_0_4px_rgba(198,31,50,0.08)]"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by city, chapter vibe, or program focus"
            type="search"
            value={query}
          />
        </label>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {visible.map((chapter) => (
          <ChapterCard key={chapter.slug} chapter={chapter} />
        ))}
      </div>
    </div>
  );
}
