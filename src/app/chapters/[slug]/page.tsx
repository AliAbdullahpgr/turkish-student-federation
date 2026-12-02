import { notFound } from "next/navigation";
import { CTASection, EventCard, GalleryPreview, StoryCard } from "@/components/federation/sections";
import {
  chapters,
  getChapter,
  getChapterEvents,
  getChapterGallery,
  getChapterStories,
} from "@/lib/federation-content";
import { buildMetadata } from "@/lib/federation-metadata";
import { Badge, Container, Monogram, Panel } from "@/components/federation/primitives";
import Image from "next/image";

export function generateStaticParams() {
  return chapters.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = getChapter(slug);

  if (!chapter) {
    return buildMetadata({
      title: "Chapter",
      description: "Turkish Student Federation chapter page.",
      path: `/chapters/${slug}`,
    });
  }

  return buildMetadata({
    title: chapter.name,
    description: chapter.summary,
    path: `/chapters/${chapter.slug}`,
  });
}

export default async function ChapterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = getChapter(slug);

  if (!chapter) notFound();

  const chapterEvents = getChapterEvents(chapter.slug).slice(0, 2);
  const chapterStories = getChapterStories(chapter.slug);
  const chapterGallery = getChapterGallery(chapter.slug);

  return (
    <>
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(22rem,0.9fr)] lg:items-end">
            <div>
              <Badge>{chapter.region}</Badge>
              <h1 className="mt-5 font-headline text-[3.2rem] font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-[4.6rem]">
                {chapter.name}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">{chapter.summary}</p>
              <p className="mt-5 max-w-3xl text-base leading-8 text-muted">{chapter.personality}</p>
            </div>
            <Panel className="px-6 py-6" strong>
              <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
                Signature format
              </p>
              <p className="mt-4 font-headline text-3xl font-semibold leading-10 tracking-[-0.04em] text-foreground">
                {chapter.signature}
              </p>
              <p className="mt-4 text-sm leading-7 text-muted">{chapter.joinPitch}</p>
            </Panel>
          </div>
        </Container>
      </section>

      <section className="py-8 sm:py-12">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.82fr)] lg:items-start">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2.5rem]">
              <Image
                fill
                priority
                alt={chapter.name}
                className="object-cover"
                sizes="(min-width: 1024px) 56vw, 100vw"
                src={chapter.heroImage}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,34,51,0.08),rgba(26,34,51,0.38))]" />
            </div>

            <div className="space-y-5">
              <Panel className="px-6 py-6" strong>
                <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
                  Focus areas
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {chapter.focus.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </Panel>
              <Panel className="px-6 py-6" strong>
                <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
                  Local leads
                </p>
                <div className="mt-4 space-y-4">
                  {chapter.leaders.map((leader) => (
                    <div key={leader.name} className="flex items-center gap-4">
                      <Monogram className="h-14 w-14 rounded-[1.3rem]" initials={leader.initials} />
                      <div>
                        <p className="font-headline text-2xl font-semibold tracking-[-0.04em] text-foreground">
                          {leader.name}
                        </p>
                        <p className="text-sm text-muted">{leader.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <div className="grid gap-5 md:grid-cols-3">
            {chapter.metrics.map((metric) => (
              <Panel key={metric.label} className="px-6 py-6" strong>
                <p className="font-headline text-5xl font-semibold tracking-[-0.05em] text-foreground">
                  {metric.value}
                </p>
                <p className="mt-4 text-sm leading-7 text-muted">{metric.label}</p>
              </Panel>
            ))}
          </div>
        </Container>
      </section>

      {chapterEvents.length > 0 ? (
        <section className="py-14 sm:py-18">
          <Container>
            <div className="mb-10 max-w-3xl">
              <Badge>Chapter calendar</Badge>
              <h2 className="mt-4 font-headline text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
                Events tied to this chapter rhythm
              </h2>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {chapterEvents.map((event) => (
                <EventCard key={event.slug} event={event} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {chapterStories.length > 0 ? (
        <section className="py-14 sm:py-18">
          <Container>
            <div className="mb-10 max-w-3xl">
              <Badge>Chapter reporting</Badge>
              <h2 className="mt-4 font-headline text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
                Stories from the chapter desk
              </h2>
            </div>
            <div className="grid gap-6 xl:grid-cols-3">
              {chapterStories.map((story) => (
                <StoryCard key={story.slug} story={story} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {chapterGallery.length > 0 ? (
        <section className="py-14 sm:py-18">
          <Container>
            <div className="mb-10 max-w-3xl">
              <Badge>Visual proof</Badge>
              <h2 className="mt-4 font-headline text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
                How the chapter looks in motion
              </h2>
            </div>
            <GalleryPreview items={chapterGallery} />
          </Container>
        </section>
      ) : null}

      <CTASection
        description={chapter.joinPitch}
        eyebrow="Join locally"
        primary={{ href: "/join", label: "Apply To Join TSF" }}
        secondary={{ href: "/chapters", label: "Compare Other Chapters" }}
        title={`The next step into ${chapter.city} chapter life is simple.`}
      />
    </>
  );
}
