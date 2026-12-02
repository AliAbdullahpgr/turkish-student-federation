"use client";

import { startTransition, useDeferredValue, useState } from "react";
import type { Story } from "@/lib/federation-content";
import { newsCategories } from "@/lib/federation-content";
import { StoryCard } from "./sections";

export function NewsBoard({ stories }: { stories: Story[] }) {
  const [category, setCategory] = useState<(typeof newsCategories)[number]>("All");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const visible = stories.filter((story) => {
    const matchesCategory = category === "All" || story.category === category;
    const haystack = `${story.title} ${story.excerpt} ${story.tags.join(" ")}`.toLowerCase();
    const matchesQuery = deferredQuery.trim() === "" || haystack.includes(deferredQuery.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap gap-2">
          {newsCategories.map((option) => (
            <button
              key={option}
              className={`rounded-full px-4 py-2 font-label text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                category === option
                  ? "bg-primary text-white"
                  : "border border-[rgba(26,34,51,0.12)] bg-white/70 text-foreground"
              }`}
              onClick={() => startTransition(() => setCategory(option))}
              type="button"
            >
              {option}
            </button>
          ))}
        </div>

        <label className="block xl:w-[24rem]">
          <span className="sr-only">Search stories</span>
          <input
            className="h-12 w-full rounded-full border border-[rgba(26,34,51,0.12)] bg-white/72 px-5 text-sm text-foreground outline-none ring-0 transition-shadow focus:shadow-[0_0_0_4px_rgba(198,31,50,0.08)]"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search story topics, chapter names, or campaign themes"
            type="search"
            value={query}
          />
        </label>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {visible.map((story) => (
          <StoryCard key={story.slug} story={story} />
        ))}
      </div>
    </div>
  );
}
