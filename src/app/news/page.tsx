import { NewsBoard } from "@/components/federation/news-board";
import { CTASection } from "@/components/federation/sections";
import { stories } from "@/lib/federation-content";
import { buildMetadata } from "@/lib/federation-metadata";
import { Badge, Container, Panel, SectionHeading } from "@/components/federation/primitives";

export const metadata = buildMetadata({
  title: "News",
  description: "Read announcements, campaign stories, chapter reporting, and member voices from the Turkish Student Federation.",
  path: "/news",
});

export default function NewsPage() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)] lg:items-end">
            <div>
              <Badge>Newsroom</Badge>
              <h1 className="mt-5 font-headline text-[3.1rem] font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-[4.4rem]">
                The federation should be able to report on itself well.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                TSF news is not filler. It is where the federation explains what it is doing, how
                chapters are changing, and why student-led work deserves a cleaner public record.
              </p>
            </div>
            <Panel className="px-6 py-6" strong>
              <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
                Editorial balance
              </p>
              <p className="mt-4 font-headline text-3xl font-semibold leading-10 tracking-[-0.04em] text-foreground">
                Fast reporting for the news desk. Slower prestige writing for the journal.
              </p>
            </Panel>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <SectionHeading
            eyebrow="Browse stories"
            title="Search by theme, chapter, or newsroom category."
            description="The newsroom supports multiple kinds of writing while staying visually coherent and easy to scan."
          />
          <div className="mt-10">
            <NewsBoard stories={stories} />
          </div>
        </Container>
      </section>

      <CTASection
        description="Read the journal for slower essays and field guides, or contact the press desk for interviews and statements."
        eyebrow="More editorial"
        primary={{ href: "/journal", label: "Open The Journal" }}
        secondary={{ href: "/contact", label: "Contact The Press Desk" }}
        title="A strong federation writes in more than one register."
      />
    </>
  );
}
