"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryItem } from "@/lib/federation-content";
import { galleryFilters } from "@/lib/federation-content";
import { Badge, Panel } from "./primitives";

export function GalleryWall({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<(typeof galleryFilters)[number]>("All");
  const [selected, setSelected] = useState<number | null>(null);

  const visible = items.filter((item) => filter === "All" || item.category === filter);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {galleryFilters.map((option) => (
          <button
            key={option}
            className={`rounded-full px-4 py-2 font-label text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
              filter === option
                ? "bg-primary text-white"
                : "border border-[rgba(26,34,51,0.12)] bg-white/70 text-foreground"
            }`}
            onClick={() => setFilter(option)}
            type="button"
          >
            {option}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((item, index) => (
          <Panel key={`${item.title}-${index}`} className="overflow-hidden">
            <button
              className="group block w-full text-left"
              onClick={() => setSelected(index)}
              type="button"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  fill
                  alt={item.title}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 1280px) 31vw, (min-width: 640px) 48vw, 100vw"
                  src={item.image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,34,51,0),rgba(26,34,51,0.4))]" />
              </div>
              <div className="px-5 pb-5 pt-4">
                <Badge>{item.category}</Badge>
                <h3 className="mt-4 font-headline text-2xl font-semibold tracking-[-0.04em] text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.caption}</p>
              </div>
            </button>
          </Panel>
        ))}
      </div>

      {selected !== null ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(26,34,51,0.84)] p-4 backdrop-blur-xl"
          onClick={() => setSelected(null)}
        >
          <button
            aria-label="Close gallery image"
            className="absolute right-6 top-6 rounded-full border border-white/12 bg-white/10 px-4 py-3 font-label text-xs font-semibold uppercase tracking-[0.2em] text-white"
            onClick={() => setSelected(null)}
            type="button"
          >
            Close
          </button>

          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/10]">
              <Image
                fill
                alt={visible[selected].title}
                className="object-cover"
                sizes="100vw"
                src={visible[selected].image}
              />
            </div>
            <div className="px-6 py-5 text-white">
              <Badge className="bg-white/12 text-white">{visible[selected].category}</Badge>
              <h3 className="mt-4 font-headline text-3xl font-semibold tracking-[-0.04em]">
                {visible[selected].title}
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-white/74">{visible[selected].caption}</p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
