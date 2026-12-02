"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, CalendarDays, Check, Clock3, MapPin } from "lucide-react";
import type {
  Chapter,
  Event,
  GalleryItem,
  JournalEntry,
  Leader,
  Metric,
  Program,
  Story,
  ValueCard,
} from "@/lib/federation-content";
import { Reveal } from "./animated";
import { cx, Badge, Container, Eyebrow, LinkButton, Monogram, Panel } from "./primitives";

export function HomeHero({
  metrics,
  featured,
}: {
  metrics: Metric[];
  featured: Chapter[];
}) {
  return (
    <section className="relative w-full min-h-[90vh] flex flex-col justify-center bg-black overflow-hidden pt-20">
      {/* High-Impact Hero Visual Background */}
      <div className="absolute inset-0 z-0">
        <Image
          fill
          alt={featured[0]?.name || "Hero Banner"}
          className="object-cover opacity-60"
          src={featured[0]?.heroImage || "/default-hero.jpg"}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      <Container className="relative z-10 w-full pt-20 pb-10">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-widest text-white mb-8 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-on-primary-fixed" /> Youth Movement & Leadership
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="max-w-4xl font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-[-0.02em] text-white">
            Shaping the Next <br />
            Generation of <br /> <span className="text-on-primary-fixed">Leaders.</span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <LinkButton href="/join" className="!bg-secondary !text-white hover:!bg-primary px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase border-none !shadow-none">
              Join The Federation
            </LinkButton>
            <LinkButton href="/about" className="!bg-transparent border border-white/30 !text-white hover:!bg-white/[0.08] hover:!text-white px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase shadow-none">
              Learn More
            </LinkButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function FeaturedBanner({ chapter }: { chapter: Chapter }) {
  return (
    <Reveal>
      <div className="bg-gradient-to-br from-primary to-primary-container rounded-[2.5rem] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row gap-10 lg:gap-16 items-center overflow-hidden relative shadow-2xl">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.06),transparent_60%)] pointer-events-none" />
        
        <div className="w-full lg:w-[45%] relative aspect-[16/10] rounded-[1.5rem] overflow-hidden shadow-2xl z-10 group cursor-pointer border border-white/10">
            <Image src={chapter.heroImage} fill className="object-cover transition-transform duration-700 group-hover:scale-105" alt="Featured Video" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
               <div className="w-16 h-16 bg-secondary/90 backdrop-blur-sm rounded-full flex items-center justify-center text-white group-hover:bg-on-primary-fixed group-hover:text-primary transition-all duration-300 shadow-xl group-hover:scale-110">
                 <Play fill="currentColor" size={24} className="ml-1" />
               </div>
            </div>
        </div>
        
        <div className="w-full lg:w-[55%] z-10 text-white flex flex-col items-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white mb-6 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-on-primary-fixed" /> Latest Release
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] mb-4">
                Taleem Se Takmeel <br/><span className="text-on-primary-fixed">Pakistan Ka Safar</span>
            </h2>
            <p className="text-white/80 font-body text-sm mb-8 tracking-wide">MSL Pakistan | Student Organization | Ex President</p>
            
            <div className="flex flex-wrap gap-2 mb-10">
               {['Ans Mushi', 'Seminar', 'Youth Impact'].map(tag => (
                  <span key={tag} className="rounded-full border border-white/20 bg-white/5 backdrop-blur-sm px-4 py-1.5 text-[0.7rem] uppercase tracking-wider text-white/90">
                    {tag}
                  </span>
               ))}
            </div>
            
            <Link href="/" className="inline-flex items-center justify-center rounded-full bg-on-primary-fixed px-8 py-3.5 text-[0.75rem] font-bold uppercase tracking-[0.15em] text-primary hover:bg-white hover:scale-105 transition-all duration-300">
                Follow Youtube Channel <ArrowRight size={16} className="ml-2" />
            </Link>
        </div>
      </div>
    </Reveal>
  );
}

export function ProgramCard({ program }: { program: Program }) {
  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-[1.5rem] bg-[#0c100e] text-white h-full flex flex-col group shadow-xl border border-white/5">
        <div className="relative aspect-[4/4.5] overflow-hidden">
            <Image 
              fill 
              alt={program.title} 
              src={program.image}
              className="object-cover transition-transform duration-[1.5s] group-hover:scale-110 opacity-90"
              sizes="(min-width: 1024px) 33vw, 100vw"
            />
            {/* Dark gradient overlay mimicking the "Our Course" Islamic Matters card style */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c100e] via-[#0c100e]/60 to-transparent" />
            
            <div className="absolute top-5 right-5 w-12 h-12 bg-primary rounded-full flex items-center justify-center border-2 border-white/20 shadow-lg">
                <span className="text-white font-display text-[0.55rem] font-bold leading-tight text-center tracking-widest text-on-primary-fixed">MSL<br/>ORG</span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col items-center text-center z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-[0.6rem] font-label uppercase tracking-[0.3em] text-white/80 mb-3">
                Understanding The Basics
              </p>
              <h3 className="font-display text-4xl lg:text-[2.75rem] font-extrabold text-[#d4af62] uppercase tracking-tighter leading-[0.9] drop-shadow-md">
                {program.title}
              </h3>
              <p className="mt-4 text-[0.65rem] font-body text-white/50 tracking-widest uppercase">
                Tutor: {program.format}
              </p>
            </div>
        </div>
        
        <div className="px-8 pb-10 pt-4 bg-[#0c100e] flex flex-col items-center text-center flex-1 relative z-20">
            <p className="text-[0.9rem] font-body text-white/80 line-clamp-2 leading-relaxed">
              A structured and modern course to understand {program.title.toLowerCase()}
            </p>
            <div className="mt-8">
              <Link href={`/programs/${program.slug}`} className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-2.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white hover:bg-white/10 hover:border-white/80 transition-all duration-300">
                  Read More
              </Link>
            </div>
        </div>
      </div>
    </Reveal>
  );
}

export function StoryCard({ story }: { story: Story }) {
  return (
    <Reveal>
      <Link href={`/news/${story.slug}`} className="group block h-full">
        <Panel className="!p-0 overflow-hidden flex flex-col h-full bg-white border border-outline-variant/30 shadow-[0_10px_30px_rgba(0,0,0,0.04)] rounded-[1.5rem] transition-all duration-300 group-hover:shadow-[0_20px_40px_rgba(0,54,35,0.12)] group-hover:-translate-y-1">
           <div className="relative aspect-[16/10] overflow-hidden">
              <Image 
                src={story.image} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105" 
                alt={story.title} 
              />
              <div className="absolute inset-0 bg-black/5" />
           </div>
           <div className="p-7 flex flex-col flex-1">
              <p className="text-secondary font-bold text-[0.65rem] uppercase tracking-[0.15em] mb-3">
                {story.date}
              </p>
              <h3 className="font-display text-[1.35rem] font-bold text-foreground leading-[1.3] tracking-tight group-hover:text-primary transition-colors">
                {story.title}
              </h3>
              <p className="mt-4 text-muted text-sm line-clamp-3 font-body leading-relaxed flex-1">
                {story.excerpt}
              </p>
              <div className="mt-8 flex items-center">
                 <span className="inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2 text-[0.65rem] font-bold uppercase tracking-widest text-foreground group-hover:bg-surface-high transition-colors">
                    Read More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                 </span>
              </div>
           </div>
        </Panel>
      </Link>
    </Reveal>
  );
}

export function ValuesGrid({ items }: { items: ValueCard[] }) {
  return (
    <section className="bg-[#0c100e] py-32 sm:py-40 relative">
      <Container>
        <Reveal>
          <div className="mb-20 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end border-b border-white/10 pb-16">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/90 mb-6 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-on-primary-fixed" /> What Drives Us
              </div>
              <h2 className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.03em] text-white max-w-2xl leading-[1.05]">
                The Foundation of Our <span className="text-on-primary-fixed">Brotherhood.</span>
              </h2>
            </div>
            <LinkButton href="/about" className="!bg-white/10 border border-white/20 !text-white hover:!bg-white/[0.15] shrink-0 mb-2 rounded-full px-8 py-3 text-xs font-bold tracking-widest uppercase">
              Download Manifesto
            </LinkButton>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="group relative flex h-full flex-col bg-white/5 border border-white/10 backdrop-blur-sm p-10 rounded-[1.5rem] transition-colors hover:bg-white/10">
                 <div className="mb-16">
                   <div className="text-[1.5rem] w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center font-display font-bold text-white/50 group-hover:text-on-primary-fixed group-hover:border-on-primary-fixed/50 transition-colors">
                     {i + 1}
                   </div>
                 </div>
                 
                 <div>
                   <h3 className="font-display text-2xl font-bold text-white mb-4 leading-tight">
                     {item.title}
                   </h3>
                   <p className="text-sm font-body leading-relaxed text-white/60 group-hover:text-white/80 transition-colors line-clamp-4">
                     {item.description}
                   </p>
                 </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ContentSection({
    title,
    eyebrow,
    description,
    children,
    link,
  }: {
    title: React.ReactNode;
    eyebrow?: string;
    description?: React.ReactNode;
    children?: React.ReactNode;
    link?: { href: string; label: string };
  }) {
    return (
      <section className="py-32 sm:py-40 relative bg-background">
        <Container>
           <Reveal>
             <div className="mb-20 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end border-b border-outline-variant/30 pb-16">
               <div className="max-w-3xl">
                 {eyebrow && (
                    <div className="inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-secondary/5 px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-secondary mb-6 backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary" /> {eyebrow}
                    </div>
                 )}
                 <h2 className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.03em] text-foreground leading-[1.05]">
                   {title}
                 </h2>
                 {description && (
                   <p className="mt-8 text-xl font-body leading-[1.6] text-muted max-w-2xl">
                     {description}
                   </p>
                 )}
               </div>
               {link && (
                 <LinkButton href={link.href} className="shrink-0 mb-2 !rounded-full px-8 py-3 text-xs font-bold tracking-widest uppercase">
                   {link.label} <ArrowRight size={16} className="ml-2" />
                 </LinkButton>
               )}
             </div>
           </Reveal>
           <div className="relative">{children}</div>
        </Container>
      </section>
    );
  }

export function ChapterCard({ chapter }: { chapter: Chapter }) {
  return (
    <Reveal>
      <Link className="group block h-full" href={`/chapters/${chapter.slug}`}>
        <Panel className="h-full overflow-hidden transition-transform duration-500 group-hover:-translate-y-2 !p-0 flex flex-col" strong>
          <div className="relative aspect-[5/4] overflow-hidden">
            <Image
              fill
              alt={chapter.name}
              className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
              sizes="(min-width: 1024px) 33vw, 100vw"
              src={chapter.heroImage}
            />
            {/* Soft gradient to make the badge pop */}
            <div className="absolute inset-0 bg-linear-to-b from-black/20 to-transparent opacity-50" />
            <div className="absolute left-6 top-6">
              <Badge className="bg-surface/90 backdrop-blur-md border-none text-primary">{chapter.region}</Badge>
            </div>
          </div>
          <div className="px-8 pb-10 pt-8 flex-1 flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-label text-[0.65rem] uppercase tracking-[0.1em] text-secondary">
                  {chapter.city}
                </p>
                <h3 className="mt-3 font-display text-[2rem] leading-[1.1] font-semibold tracking-[-0.02em] text-foreground">
                  {chapter.name}
                </h3>
              </div>
              <Monogram className="h-12 w-12 rounded-xl text-[0.6rem]" initials={chapter.city.slice(0, 3)} soft />
            </div>
            <p className="mt-6 text-sm leading-[1.6] font-body text-muted flex-1">{chapter.summary}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {chapter.focus.slice(0, 3).map((item) => (
                <Badge key={item} className="bg-surface-low text-[0.6rem] text-muted">
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        </Panel>
      </Link>
    </Reveal>
  );
}



export function EventCard({ event }: { event: Event }) {
  return (
    <Panel className="h-full overflow-hidden px-6 py-6">
      <div className="flex flex-wrap gap-2">
        <Badge>{event.status}</Badge>
        <Badge>{event.track}</Badge>
      </div>
      <h3 className="mt-4 font-headline text-3xl font-semibold tracking-[-0.04em] text-foreground">
        {event.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-muted">{event.summary}</p>
      <div className="mt-6 flex flex-col gap-3 text-sm text-foreground/74">
        <span className="inline-flex items-center gap-3">
          <CalendarDays size={16} /> {event.date}
        </span>
        <span className="inline-flex items-center gap-3">
          <MapPin size={16} /> {event.location} · {event.chapter}
        </span>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {event.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
    </Panel>
  );
}



export function JournalCard({ entry }: { entry: JournalEntry }) {
  return (
    <Reveal>
      <Panel className="h-full px-6 py-6">
        <div className="flex flex-wrap gap-2">
          <Badge>{entry.format}</Badge>
          <Badge>{entry.season}</Badge>
        </div>
        <h3 className="mt-4 font-headline text-[1.9rem] font-semibold tracking-[-0.04em] text-foreground">
          {entry.title}
        </h3>
        <p className="mt-4 text-sm leading-7 text-muted">{entry.summary}</p>
        <p className="mt-5 font-label text-[0.72rem] uppercase tracking-[0.22em] text-secondary">
          {entry.theme}
        </p>
      </Panel>
    </Reveal>
  );
}

export function LeaderCard({ leader }: { leader: Leader }) {
  return (
    <Reveal>
      <Panel className="h-full px-6 py-6" strong>
        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge>{leader.tier}</Badge>
            <h3 className="mt-4 font-headline text-[1.9rem] font-semibold tracking-[-0.04em] text-foreground">
              {leader.name}
            </h3>
            <p className="mt-2 text-sm text-secondary">{leader.role}</p>
            <p className="mt-1 text-sm text-muted">{leader.base}</p>
          </div>
          <Monogram className="h-16 w-16 rounded-[1.55rem]" initials={leader.initials} />
        </div>
        <p className="mt-5 text-sm leading-7 text-muted">{leader.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {leader.focus.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </ul>
        <blockquote className="mt-6 border-l border-primary/20 pl-4 font-headline text-xl font-semibold leading-8 tracking-[-0.03em] text-foreground">
          “{leader.quote}”
        </blockquote>
      </Panel>
    </Reveal>
  );
}

export function ArticleHero({ story }: { story: Story }) {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(22rem,0.88fr)] lg:items-end">
          <div>
            <Badge>{story.category}</Badge>
            <h1 className="mt-5 max-w-4xl font-headline text-[3rem] font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-[4rem] lg:text-[4.8rem]">
              {story.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">{story.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-[0.78rem] uppercase tracking-[0.18em] text-secondary">
              <span>{story.author}</span>
              <span>{story.date}</span>
              <span className="inline-flex items-center gap-2">
                <Clock3 size={14} /> {story.readingTime}
              </span>
            </div>
          </div>

          <div className="relative aspect-[4/4.5] overflow-hidden rounded-[2.4rem]">
            <Image
              fill
              priority
              alt={story.title}
              className="object-cover"
              sizes="(min-width: 1024px) 38vw, 100vw"
              src={story.image}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,34,51,0),rgba(26,34,51,0.38))]" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ArticleBody({ story }: { story: Story }) {
  return (
    <Container className="py-10 sm:py-14">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(18rem,0.28fr)]">
        <article className="rounded-[2rem] border border-[rgba(26,34,51,0.08)] bg-white/76 px-6 py-7 shadow-[0_26px_60px_rgba(26,34,51,0.07)] sm:px-8 sm:py-8">
          <blockquote className="border-l border-primary/20 pl-5 font-headline text-2xl font-semibold leading-9 tracking-[-0.03em] text-foreground">
            “{story.pullQuote}”
          </blockquote>
          <div className="mt-8 space-y-6 text-base leading-8 text-muted">
            {story.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>

        <aside className="space-y-5">
          <Panel className="px-5 py-5">
            <Eyebrow>Story tags</Eyebrow>
            <div className="mt-4 flex flex-wrap gap-2">
              {story.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </Panel>
          <Panel className="px-5 py-5">
            <Eyebrow>Read next</Eyebrow>
            <p className="mt-4 text-sm leading-7 text-muted">
              Continue into related chapter and campaign stories from across the federation newsroom.
            </p>
            <LinkButton className="mt-5" href="/news" variant="secondary">
              Explore the newsroom
            </LinkButton>
          </Panel>
        </aside>
      </div>
    </Container>
  );
}

export function GalleryPreview({ items }: { items: GalleryItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => (
        <Reveal key={`${item.title}-${index}`} delay={index * 70}>
          <Panel className="overflow-hidden">
            <div className="relative aspect-[4/4.3] overflow-hidden">
              <Image
                fill
                alt={item.title}
                className="object-cover"
                sizes="(min-width: 1280px) 22vw, (min-width: 640px) 48vw, 100vw"
                src={item.image}
              />
            </div>
            <div className="px-5 pb-5 pt-4">
              <Badge>{item.category}</Badge>
              <h3 className="mt-4 font-headline text-2xl font-semibold tracking-[-0.04em] text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.caption}</p>
            </div>
          </Panel>
        </Reveal>
      ))}
    </div>
  );
}

export function CTASection({
  eyebrow,
  title,
  description,
  primary,
  secondary,
}: {
  eyebrow: string;
  title: string;
  description: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="overflow-hidden rounded-[2.5rem] bg-[linear-gradient(135deg,var(--color-foreground),#22324d)] px-6 py-8 text-white shadow-[0_34px_80px_rgba(26,34,51,0.18)] sm:px-8 sm:py-10">
          <Eyebrow className="text-copper">{eyebrow}</Eyebrow>
          <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-headline text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                {title}
              </h2>
              <p className="mt-5 text-base leading-8 text-white/72 sm:text-lg">{description}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <LinkButton href={primary.href}>{primary.label}</LinkButton>
              {secondary ? (
                <LinkButton href={secondary.href} variant="secondary">
                  {secondary.label}
                </LinkButton>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
