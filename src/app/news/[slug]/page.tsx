import { notFound } from "next/navigation";
import { ArticleBody, ArticleHero, CTASection, StoryCard } from "@/components/federation/sections";
import { getRelatedStories, getStory, stories } from "@/lib/federation-content";
import { buildMetadata } from "@/lib/federation-metadata";
import { Container } from "@/components/federation/primitives";

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStory(slug);

  if (!story) {
    return buildMetadata({
      title: "Story",
      description: "Turkish Student Federation newsroom story.",
      path: `/news/${slug}`,
    });
  }

  return buildMetadata({
    title: story.title,
    description: story.excerpt,
    path: `/news/${story.slug}`,
  });
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStory(slug);

  if (!story) notFound();

  const related = getRelatedStories(story.slug);

  return (
    <>
      <ArticleHero story={story} />
      <ArticleBody story={story} />

      {related.length > 0 ? (
        <section className="py-14 sm:py-18">
          <Container>
            <h2 className="font-headline text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
              Related stories
            </h2>
            <div className="mt-10 grid gap-6 xl:grid-cols-3">
              {related.map((item) => (
                <StoryCard key={item.slug} story={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <CTASection
        description="Continue through the newsroom, or move into the journal for slower and more reflective writing."
        eyebrow="Continue reading"
        primary={{ href: "/news", label: "Back To News" }}
        secondary={{ href: "/journal", label: "Visit The Journal" }}
        title="The newsroom is one layer of a wider federation publication culture."
      />
    </>
  );
}
